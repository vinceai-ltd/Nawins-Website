import Parser from "rss-parser";
import { upsertNewsArticle, pruneOldNewsArticles } from "../db";

// Auto-refreshes an "Industry News" feed from The PIE News every 24 hours.
// IMPORTANT: this only ever stores a headline, a short excerpt, and a link
// back to the original article — never the full article body. Reproducing
// full articles from another publisher would be a copyright violation; a
// curated headline+excerpt+outbound-link roundup with clear attribution is
// the standard, legal way sites do this.
const PIE_NEWS_RSS_URL = "https://thepienews.com/feed/";
const MAX_ARTICLES_PER_FETCH = 20;
const REFRESH_INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 hours

const parser = new Parser({
  timeout: 15000,
  headers: { "User-Agent": "NawinsEducationBot/1.0 (+https://www.nawinseducation.com)" },
});

function truncateExcerpt(text: string | undefined, maxLen = 220): string {
  if (!text) return "";
  // Strip any HTML tags that may be present in RSS content/description fields.
  const plain = text.replace(/<[^>]*>/g, "").trim();
  if (plain.length <= maxLen) return plain;
  return plain.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
}

export async function fetchIndustryNews() {
  try {
    const feed = await parser.parseURL(PIE_NEWS_RSS_URL);
    const items = (feed.items || []).slice(0, MAX_ARTICLES_PER_FETCH);

    if (items.length === 0) {
      console.warn("[NewsFetcher] The PIE News feed returned no items.");
      return { fetched: 0 };
    }

    let savedCount = 0;
    for (const item of items) {
      if (!item.link || !item.title) continue;
      try {
        await upsertNewsArticle({
          title: item.title.trim(),
          excerpt: truncateExcerpt(item.contentSnippet || item.content || item.summary),
          sourceUrl: item.link,
          sourceName: "The PIE News",
          imageUrl: (item as any).enclosure?.url || undefined,
          publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
        } as any);
        savedCount++;
      } catch (err) {
        console.error("[NewsFetcher] Failed to save article:", item.title, err);
      }
    }

    await pruneOldNewsArticles(40);
    console.log(`[NewsFetcher] Refreshed industry news: ${savedCount}/${items.length} articles saved.`);
    return { fetched: savedCount };
  } catch (error) {
    console.error("[NewsFetcher] Failed to fetch The PIE News RSS feed:", error);
    return { fetched: 0, error: true };
  }
}

let started = false;

/** Call once on server startup. Fetches immediately, then every 24 hours. */
export function startNewsFetcherSchedule() {
  if (started) return;
  started = true;

  // Don't block server startup — fire and forget, slightly delayed so the
  // server finishes booting first.
  setTimeout(() => {
    fetchIndustryNews();
  }, 10_000);

  setInterval(() => {
    fetchIndustryNews();
  }, REFRESH_INTERVAL_MS);

  console.log("[NewsFetcher] Scheduled industry news refresh every 24 hours.");
}
