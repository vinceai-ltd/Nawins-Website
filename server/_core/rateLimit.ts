/**
 * Lightweight in-memory sliding-window rate limiter & spam guard.
 * Zero external dependencies ($0 infrastructure cost).
 */

type BucketEntry = {
  timestamps: number[];
};

const buckets = new Map<string, BucketEntry>();

export function checkRateLimit(
  key: string,
  options: { maxRequests?: number; windowMs?: number } = {}
): { allowed: boolean; retryAfterSeconds: number } {
  const maxRequests = options.maxRequests ?? 8;
  const windowMs = options.windowMs ?? 10 * 60 * 1000; // 10 minutes
  const now = Date.now();
  const cutoff = now - windowMs;

  const entry = buckets.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, entry);
    return { allowed: false, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  buckets.set(key, entry);

  // Prevent unbounded memory growth
  if (buckets.size > 5000) {
    const firstKey = buckets.keys().next().value;
    if (firstKey) buckets.delete(firstKey);
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Basic spam heuristic: honeypot field check + gibberish/URL flood check.
 */
export function detectSpamSubmission(input: {
  honeypot?: string;
  name: string;
  message?: string;
}): { isSpam: boolean; reason?: string } {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { isSpam: true, reason: "honeypot_triggered" };
  }

  const msg = (input.message || "").toLowerCase();
  const urlMatches = msg.match(/https?:\/\//g);
  if (urlMatches && urlMatches.length >= 3) {
    return { isSpam: true, reason: "excessive_links" };
  }

  if (/(viagra|casino|crypto\s*signal|porn|forex\s*bot)/i.test(msg)) {
    return { isSpam: true, reason: "spam_keywords" };
  }

  return { isSpam: false };
}
