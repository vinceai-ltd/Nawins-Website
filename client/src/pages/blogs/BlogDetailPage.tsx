import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/shared/CTASection";
import { useParams, useLocation } from "wouter";
import { Clock, ChevronLeft, Calendar, User } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { ARTICLES, TAG_COLORS } from "./BlogPage";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const blogQuery = trpc.blog.getBySlug.useQuery({ slug: slug || "" }, { enabled: !!slug });

  // Prefer the live, database-backed post. If it isn't found there (for
  // example the DB is unreachable, or this slug belongs to one of the
  // built-in starter articles), fall back to the local article set.
  const fallback = ARTICLES.find(a => a.slug === slug);

  const article = blogQuery.data
    ? {
        title: blogQuery.data.title,
        excerpt: blogQuery.data.excerpt || "",
        content: blogQuery.data.content || "",
        tag: blogQuery.data.category || "General",
        readTime: blogQuery.data.readTime || "5 min",
        date: new Date(blogQuery.data.createdAt as unknown as string).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        author: blogQuery.data.author || "Nawins Education",
        img: blogQuery.data.imageUrl || "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80",
      }
    : fallback
    ? { ...fallback }
    : null;

  const related = ARTICLES.filter(a => a.slug !== slug).slice(0, 3);

  if (!blogQuery.isLoading && !article) {
    return (
      <div className="min-h-screen bg-brand-subtle">
        <Navigation />
        <div className="container py-24 text-center">
          <h1 className="text-3xl font-bold text-brand-ink mb-3">Article not found</h1>
          <p className="text-muted-foreground mb-6">This post may have been moved or unpublished.</p>
          <button onClick={() => setLocation("/blogs")} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white">
            <ChevronLeft className="w-4 h-4" /> Back to all articles
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-brand-subtle">
        <Navigation />
        <div className="container py-24 text-center text-muted-foreground">Loading article…</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero image */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={article.img} alt={article.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="container pb-8">
            <button onClick={() => setLocation("/blogs")} className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-medium mb-4 transition-colors">
              <ChevronLeft className="w-4 h-4" /> Back to all articles
            </button>
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold mb-3 ${TAG_COLORS[article.tag] || "bg-white/20 text-white"}`}>
              {article.tag}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white max-w-3xl leading-tight">{article.title}</h1>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Article body */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-5 mb-8 text-sm text-muted-foreground border-b border-brand-hairline pb-6">
                <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {article.author}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {article.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {article.readTime} read</span>
              </div>

              <p className="text-lg text-brand-ink font-medium leading-relaxed mb-8">{article.excerpt}</p>

              <div className="prose max-w-none">
                {article.content.split("\n\n").filter(Boolean).map((para, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed mb-5 text-[15px]">{para}</p>
                ))}
              </div>

              <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#0C3752] to-[#040F23] p-8 text-center">
                <h3 className="text-xl font-bold text-white mb-2">Ready to take the next step?</h3>
                <p className="text-[#FAF8F5]/85 text-sm mb-5">Book a free consultation with our counselors and get personalised guidance for your study abroad journey.</p>
                <button onClick={() => setLocation("/book-consultation")} className="rounded-full bg-accent hover:bg-[#0C6B6E] text-white font-semibold px-8 py-3 text-sm transition-colors">
                  Book a free consultation
                </button>
              </div>
            </div>

            {/* Sidebar — related articles */}
            <div>
              <h3 className="font-bold text-brand-ink mb-4">Related Articles</h3>
              <div className="space-y-4">
                {related.map(r => (
                  <div
                    key={r.slug}
                    onClick={() => setLocation(`/blogs/${r.slug}`)}
                    className="flex gap-3 rounded-xl bg-white border border-brand-hairline p-3 hover:shadow-md transition-all group cursor-pointer"
                  >
                    <img src={r.img} alt={r.title} className="w-20 h-16 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-ink leading-snug line-clamp-2 group-hover:text-accent transition-colors">{r.title}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{r.readTime} read</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
