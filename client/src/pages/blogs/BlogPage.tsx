import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Clock, ChevronRight, Tag, ExternalLink, Newspaper } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import CTASection from "@/components/shared/CTASection";

const CATEGORIES = [
  { id: "all",          label: "All Articles" },
  { id: "visa",         label: "Visa & Immigration" },
  { id: "university",   label: "University Guides" },
  { id: "scholarship",  label: "Scholarships" },
  { id: "ielts",        label: "IELTS & Language" },
  { id: "student-life", label: "Student Life" },
  { id: "application",  label: "Application Tips" },
];

function slugify(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export const ARTICLES = [
  {
    id: 1, featured: true,
    title: "Complete Guide to UK Student Visa 2027 — Everything You Need to Know",
    excerpt: "The UK Student Visa (formerly Tier 4) process can be overwhelming. This comprehensive guide breaks down every step — from CAS to biometrics — so you know exactly what to expect.",
    content: "The UK Student Visa (formerly Tier 4) process can feel overwhelming, but breaking it into stages makes it manageable.\n\nStep 1: Receive your CAS (Confirmation of Acceptance for Studies) from your university once you've accepted your offer and paid any required deposit.\n\nStep 2: Gather your financial evidence — proof of tuition and living cost funds held for at least 28 consecutive days.\n\nStep 3: Complete your online visa application and pay the visa fee plus the Immigration Health Surcharge (IHS).\n\nStep 4: Book and attend your biometric appointment at a visa application centre.\n\nStep 5: Track your application and prepare for a possible credibility interview.\n\nMost decisions arrive within 3 weeks for applications made outside the UK. Our counselors guide you through each of these steps individually, double-checking documents before submission to minimise the risk of refusal.",
    category: "visa", tag: "Visa & Immigration",
    readTime: "8 min", date: "December 6, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
  },
  {
    id: 2, featured: false,
    title: "Top 10 UK Universities for Indian Students in 2027",
    excerpt: "From University of Greenwich to Ulster University London — here are the UK universities with the highest acceptance rates and best support for Indian students.",
    content: "Choosing the right UK university is about far more than league tables. For Indian students, factors like dedicated international support teams, post-study work pathways, scholarship availability, and realistic entry requirements matter just as much as rankings.\n\nOur partner network spans universities known for strong industry links, modern campuses, and consistently high visa approval rates for Indian applicants. Each offers a slightly different mix of strengths — some excel in business and management, others in engineering, nursing, or computing.\n\nRather than chasing prestige alone, we help you shortlist based on your specific course, budget, and career goals, then match you to the institutions most likely to both accept you and support you once you arrive.",
    category: "university", tag: "University Guides",
    readTime: "6 min", date: "December 2, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
  },
  {
    id: 3, featured: false,
    title: "IELTS Score Requirements for UK Universities in 2027",
    excerpt: "Different courses require different IELTS scores. We break down minimum band requirements for Business, Engineering, Nursing, and Law across our partner universities.",
    content: "Most UK undergraduate programmes ask for an overall IELTS band of 6.0–6.5, while postgraduate and competitive courses such as Law or Medicine often require 7.0 or higher, sometimes with a minimum of 6.5 in each individual section.\n\nNursing and healthcare-related courses tend to have the strictest requirements because of UK professional body standards, while Business and Computing programmes are often more flexible and may accept band 6.0 with weaker individual sub-scores.\n\nWe recommend taking your IELTS at least 2–3 months before your application deadline, giving you time to retake individual sections if needed through IELTS One Skill Retake where available.",
    category: "ielts", tag: "IELTS & Language",
    readTime: "5 min", date: "November 28, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
  },
  {
    id: 4, featured: false,
    title: "How to Write a Strong Statement of Purpose (SOP) for UK Universities",
    excerpt: "Your SOP is your first impression. Discover the structure, tone, and content that UK admissions teams look for — with tips from our counselors who've reviewed hundreds.",
    content: "A strong SOP tells a coherent story: why this subject, why this university, and why now. Admissions officers read hundreds of these, so generic statements stand out for the wrong reasons.\n\nStart with a specific moment or experience that sparked your interest in the field — avoid opening with dictionary definitions or overly broad statements about the importance of your subject.\n\nMiddle paragraphs should connect your academic background and any work experience directly to the skills the course will build, and explicitly reference course modules, faculty research, or facilities at that specific university.\n\nClose by linking the degree to a realistic career plan. Keep the tone confident but factual, avoid clichés, and always have a second pair of eyes review it before submission.",
    category: "application", tag: "Application Tips",
    readTime: "7 min", date: "June 6, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80",
  },
  {
    id: 5, featured: false,
    title: "Scholarships for Indian Students Studying in the UK — 2027 Guide",
    excerpt: "From Chevening to university-specific awards, here's a curated list of scholarships available to Indian students applying to UK universities in the 2027 intake.",
    content: "Scholarships for Indian students studying in the UK generally fall into three categories: government-funded awards like the Chevening Scholarship and GREAT Scholarships, university-specific merit awards, and external/private trust scholarships.\n\nMost university scholarships are awarded automatically on offer, based on your academic profile — there's often no separate application needed, but deadlines for some merit awards fall earlier than the main course deadline, so timing matters.\n\nWe help you identify which awards you qualify for, prepare any required essays, and avoid missing early scholarship deadlines that are easy to overlook when focused on the main application.",
    category: "scholarship", tag: "Scholarships",
    readTime: "6 min", date: "November 22, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
  },
  {
    id: 6, featured: false,
    title: "What Is CAS and Why Does It Matter for Your UK Student Visa?",
    excerpt: "CAS (Confirmation of Acceptance for Studies) is the document that unlocks your UK visa application. Here's everything you need to know about it and how Nawins helps you get it.",
    content: "A CAS (Confirmation of Acceptance for Studies) is a unique reference number issued by your university once you've met all conditions of your offer, including any deposit payment. Without it, you cannot submit a UK student visa application.\n\nYour CAS contains key details the Home Office cross-checks against your visa application — course name, dates, tuition fees, and the financial evidence you've declared — so accuracy matters enormously.\n\nWe coordinate directly with your university's CAS team to make sure it's issued correctly and with enough lead time before your intended visa application date, since CAS has a validity window and errors can cause delays.",
    category: "visa", tag: "Visa & Immigration",
    readTime: "4 min", date: "June 2, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
  },
  {
    id: 7, featured: false,
    title: "Student Life in London — A Guide for Indian Students in 2027",
    excerpt: "Accommodation costs, transport, part-time work, food, social life — everything you need to know about living in London as an international student from India.",
    content: "London is one of the most exciting but also most expensive cities to study in. Budgeting realistically before you arrive makes the transition far smoother.\n\nAccommodation is typically your largest expense — university halls offer convenience and community, while private shared housing can be more affordable once you're settled. Transport costs drop significantly with a student Oyster card, and most students find part-time work (up to 20 hours/week during term) helps offset day-to-day costs.\n\nGetting involved in societies and student unions early is one of the fastest ways to build a support network and feel at home in a new city.",
    category: "student-life", tag: "Student Life",
    readTime: "9 min", date: "November 14, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
  },
  {
    id: 8, featured: false,
    title: "How to Prepare for Your UK Visa Interview in 2027",
    excerpt: "Many students fear the UK visa interview. Our counselors share the most common questions, what officers look for, and how to answer with confidence.",
    content: "Not every applicant is called for a credibility interview, but it's worth preparing regardless. Officers are primarily checking that your course choice, financial situation, and post-study plans are genuine and consistent with what's on your application.\n\nCommon questions cover why you chose this specific course and university, how you'll fund your studies, what your plans are after graduation, and basic details about your course structure.\n\nThe key is consistency — your answers should match exactly what's in your SOP and application documents. We run mock interview sessions with students so the real interview feels familiar rather than stressful.",
    category: "visa", tag: "Visa & Immigration",
    readTime: "5 min", date: "November 9, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  },
  {
    id: 9, featured: false,
    title: "MBA in the UK — Top Universities, Costs & Career Outcomes",
    excerpt: "An MBA from a UK university can transform your career. We compare the top programmes, tuition fees, ROI, and GMAT/IELTS requirements for 2027 intake.",
    content: "A UK MBA is typically a one-year, intensive programme — shorter than the two-year US format, which means lower overall cost and a faster return to the workforce.\n\nTuition for UK MBA programmes varies widely, and so does the weight placed on GMAT/GRE scores — many UK business schools place more emphasis on professional experience and a strong personal statement than test scores alone.\n\nIELTS requirements for MBA programmes tend to sit at the higher end (typically 6.5–7.0 overall), reflecting the heavy emphasis on case-study discussion and group work. We help you compare programmes not just on ranking, but on alumni network strength and the specific industries each school's career service is best connected to.",
    category: "university", tag: "University Guides",
    readTime: "8 min", date: "November 3, 2026", author: "Nawins Education",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
  },
].map(a => ({ ...a, slug: slugify(a.title) }));

export const TAG_COLORS: Record<string, string> = {
  "Visa & Immigration": "bg-brand-subtle text-primary border border-brand-hairline",
  "University Guides":  "bg-brand-subtle text-accent border border-brand-hairline",
  "Scholarships":       "bg-brand-subtle text-primary border border-brand-hairline",
  "IELTS & Language":   "bg-brand-subtle text-accent border border-brand-hairline",
  "Student Life":       "bg-brand-subtle text-primary border border-brand-hairline",
  "Application Tips":   "bg-brand-subtle text-accent border border-brand-hairline",
};

export default function Blogs() {
  const [, setLocation] = useLocation();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");

  const subscribeMutation = trpc.newsletter.subscribe.useMutation({
    onSuccess: () => { toast.success("Subscribed!"); setEmail(""); },
    onError: () => toast.error("Please try again."),
  });

  const blogQuery = trpc.blog.list.useQuery();

  // Prefer live posts published from the admin CMS; fall back to the
  // built-in article set so the page never looks empty before any posts
  // have been published (or if the database is briefly unreachable).
  const liveArticles = (blogQuery.data ?? []).map(row => ({
    id: row.id,
    featured: !!row.featured,
    title: row.title,
    excerpt: row.excerpt || "",
    content: row.content || "",
    category: (row.category || "General").toLowerCase().replace(/\s+/g, "-"),
    tag: row.category || "General",
    readTime: row.readTime || "5 min",
    date: new Date(row.createdAt as unknown as string).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    author: row.author || "Nawins Education",
    img: row.imageUrl || "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
    slug: row.slug,
  }));

  const allArticles = liveArticles.length > 0 ? liveArticles : ARTICLES;

  const featured = allArticles.find(a => a.featured) ?? allArticles[0];
  const filtered = allArticles.filter(a => a.id !== featured?.id).filter(a => {
    const matchCat = activeCategory === "all" || a.category.includes(activeCategory);
    const matchSearch = !search.trim() || a.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const goToArticle = (slug: string) => setLocation(`/blogs/${slug}`);

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-16 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">
            News & Articles
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">Study Abroad Insights</h1>
          <p className="text-[#FAF8F5]/85 text-lg max-w-2xl mb-8">
            Expert guides, visa updates, scholarship alerts, and student success stories — all in one place.
          </p>
          <div className="max-w-lg relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#FAF8F5]/75" />
            <Input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="h-12 rounded-full border-white/25 bg-white/10 pl-10 text-white placeholder:text-[#FAF8F5]/65" />
          </div>
        </div>
      </section>

      {/* Category tabs */}
      <section className="py-3 bg-white border-b border-brand-hairline sticky top-[68px] z-40">
        <div className="container flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-white"
                  : "bg-brand-subtle text-muted-foreground border border-brand-hairline hover:border-accent hover:text-accent"
              }`}>
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Main feed */}
            <div className="lg:col-span-2 space-y-6">
              {/* Featured article */}
              {activeCategory === "all" && !search && featured && (
                <div
                  onClick={() => goToArticle(featured.slug)}
                  className="rounded-2xl overflow-hidden bg-white border border-brand-hairline shadow-sm group cursor-pointer"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img src={featured.img} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">Featured</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${TAG_COLORS[featured.tag] || "bg-brand-subtle text-primary"}`}>
                        {featured.tag}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />{featured.readTime} read
                      </span>
                      <span className="text-xs text-muted-foreground">{featured.date}</span>
                    </div>
                    <h2 className="text-xl font-bold text-brand-ink mb-2 group-hover:text-accent transition-colors leading-tight">{featured.title}</h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                    <button onClick={(e) => { e.stopPropagation(); goToArticle(featured.slug); }} className="inline-flex items-center gap-1.5 text-accent text-sm font-semibold hover:gap-2.5 transition-all">
                      Read full article <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Article list */}
              {filtered.map(article => (
                <div
                  key={article.id}
                  onClick={() => goToArticle(article.slug)}
                  className="flex gap-4 rounded-2xl bg-white border border-brand-hairline p-4 group hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="relative w-28 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${TAG_COLORS[article.tag] || "bg-brand-subtle text-primary"}`}>
                        {article.tag}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock className="w-3 h-3" />{article.readTime}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-brand-ink mb-1.5 group-hover:text-accent transition-colors leading-snug line-clamp-2">{article.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{article.excerpt}</p>
                    <p className="text-[10px] text-muted-foreground mt-1.5">{article.date} · {article.author}</p>
                  </div>
                </div>
              ))}

              {filtered.length === 0 && !featured && (
                <div className="py-16 text-center text-muted-foreground bg-white rounded-2xl border border-brand-hairline">
                  <Search className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
                  <p>No articles found. Try a different search or category.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Newsletter */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0C3752] to-[#040F23] p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Stay Updated</h3>
                <p className="text-[#FAF8F5]/85 text-sm mb-4">Get weekly study abroad insights, visa alerts, and scholarship notices directly in your inbox.</p>
                <form onSubmit={e => { e.preventDefault(); subscribeMutation.mutate({ email }); }} className="space-y-3">
                  <Input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com" required
                    className="rounded-xl h-10 bg-white/10 border-white/20 text-white placeholder:text-[#FAF8F5]/60 text-sm" />
                  <Button type="submit" disabled={subscribeMutation.isPending}
                    className="w-full rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold text-sm h-10">
                    {subscribeMutation.isPending ? "Subscribing..." : "Subscribe Free"}
                  </Button>
                </form>
              </div>

              {/* Popular tags */}
              <div className="rounded-2xl bg-white border border-brand-hairline p-6">
                <h3 className="font-bold text-brand-ink mb-4 flex items-center gap-2"><Tag className="w-4 h-4 text-accent" /> Popular Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {["UK Student Visa","IELTS Tips","Scholarships 2027","Study in London","CAS Process","MBA UK","SOP Writing","Pre-departure","HDFC Credila"].map(t => (
                    <span key={t} className="rounded-full border border-brand-hairline px-3 py-1 text-xs text-muted-foreground hover:border-accent hover:text-accent cursor-pointer transition-all">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div className="rounded-2xl bg-brand-subtle border border-brand-hairline p-6">
                <h3 className="font-bold text-brand-ink mb-4">Quick Links</h3>
                <div className="space-y-2">
                  {[
                    { label: "Book a free consultation", href: "/book-consultation" },
                    { label: "Check Eligibility", href: "/eligibility-checker" },
                    { label: "Free Assessment Form", href: "/free-assessment" },
                    { label: "Student Essentials", href: "/student-essentials" },
                    { label: "University Partners", href: "/universities" },
                  ].map(link => (
                    <a key={link.label} href={link.href}
                      className="flex items-center justify-between rounded-xl border border-brand-hairline bg-white px-3 py-2.5 text-xs font-semibold text-brand-ink hover:border-accent hover:text-accent transition-all group">
                      {link.label}
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry News — auto-updated, headline + excerpt + link out only */}
      <IndustryNewsSection />

      <CTASection />
      <Footer />
    </div>
  );
}

function IndustryNewsSection() {
  const newsQuery = trpc.news.list.useQuery({ limit: 9 });
  const articles = newsQuery.data ?? [];

  if (!newsQuery.isLoading && articles.length === 0) return null;

  return (
    <section className="py-20 bg-brand-subtle">
      <div className="container">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-brand-hairline px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
            <Newspaper className="w-3.5 h-3.5" /> Industry News
          </span>
          <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-brand-ink mb-2">Latest from The PIE News</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            A curated, auto-updating roundup of global international-education news — refreshed daily, with full credit and links to the original articles.
          </p>
        </div>

        {newsQuery.isLoading ? (
          <p className="text-center text-muted-foreground text-sm">Loading latest industry news…</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {articles.map((a: any) => (
              <a
                key={a.id}
                href={a.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white border border-brand-hairline p-5 hover:shadow-lg hover:border-accent transition-all flex flex-col"
              >
                <span className="text-[10px] font-semibold uppercase tracking-wider text-accent mb-2">{a.sourceName || "The PIE News"}</span>
                <h3 className="text-sm font-bold text-brand-ink leading-snug mb-2 group-hover:text-accent transition-colors line-clamp-3">{a.title}</h3>
                {a.excerpt && <p className="text-xs text-muted-foreground line-clamp-3 flex-1">{a.excerpt}</p>}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent mt-3">
                  Read on The PIE News <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
