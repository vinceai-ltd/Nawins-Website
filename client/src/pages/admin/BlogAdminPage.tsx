import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { PlusCircle, Edit, Trash2, Eye, ArrowLeft, LogOut, BookOpen, ImageIcon, Star } from "lucide-react";
import { trpc } from "@/lib/trpc";

// NOTE: this is a simple shared password, not a per-user login. Change it
// (and the matching BLOG_ADMIN_PASSWORD env var on the server) before
// handing this site over to the client.
const ADMIN_PASSWORD = "Nawins@Admin2026";

const EMPTY_FORM = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "General",
  author: "Nawins Education",
  readTime: "5 min read",
  imageUrl: "",
  featured: false,
  published: true,
};

function slugify(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export default function BlogAdmin() {
  const [, setLocation] = useLocation();
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [view, setView] = useState<"list" | "create" | "edit">("list");
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = useState(false);

  const utils = trpc.useUtils?.() as any;
  const postsQuery = trpc.admin.blogs.list.useQuery({ password: pw }, { enabled: authed });

  const invalidate = () => {
    if (utils?.admin?.blogs?.list?.invalidate) utils.admin.blogs.list.invalidate();
    else postsQuery.refetch();
  };

  const createMutation = trpc.admin.blogs.create.useMutation({
    onSuccess: () => { toast.success("Post published successfully!"); invalidate(); setView("list"); },
    onError: (e: any) => toast.error(e?.message || "Failed to publish post."),
  });
  const updateMutation = trpc.admin.blogs.update.useMutation({
    onSuccess: () => { toast.success("Post updated successfully!"); invalidate(); setView("list"); },
    onError: (e: any) => toast.error(e?.message || "Failed to update post."),
  });
  const deleteMutation = trpc.admin.blogs.delete.useMutation({
    onSuccess: () => { toast.success("Post deleted."); invalidate(); },
    onError: (e: any) => toast.error(e?.message || "Failed to delete post."),
  });

  const posts = postsQuery.data ?? [];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) { setAuthed(true); toast.success("Logged in successfully."); }
    else toast.error("Incorrect password. Please try again.");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { password: pw, ...form };
    if (view === "create") {
      createMutation.mutate(payload);
    } else if (view === "edit" && editId) {
      updateMutation.mutate({ ...payload, id: editId });
    }
  };

  const startCreate = () => {
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setView("create");
  };

  const startEdit = (post: any) => {
    setForm({
      title: post.title || "",
      slug: post.slug || "",
      excerpt: post.excerpt || "",
      content: post.content || "",
      category: post.category || "General",
      author: post.author || "Nawins Education",
      readTime: post.readTime || "5 min read",
      imageUrl: post.imageUrl || "",
      featured: !!post.featured,
      published: post.published !== 0,
    });
    setSlugTouched(true);
    setEditId(post.id);
    setView("edit");
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this post?")) deleteMutation.mutate({ password: pw, id });
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  if (!authed) return (
    <div className="min-h-screen bg-brand-subtle flex items-center justify-center p-4">
      <Card className="p-8 w-full max-w-sm border border-brand-hairline shadow-lg">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-7 h-7 text-[#FAF8F5]" />
          </div>
          <h1 className="text-xl font-bold text-brand-ink">Nawins Blog Admin</h1>
          <p className="text-sm text-muted-foreground mt-1">Enter your admin password to manage blog posts</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Admin Password</label>
            <Input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="Enter admin password" required className="rounded-xl h-11" />
          </div>
          <Button type="submit" className="w-full h-11 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold">
            Login to Dashboard
          </Button>
        </form>
        <p className="text-xs text-center text-muted-foreground mt-4">Contact your administrator for access.</p>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-subtle">
      <div className="bg-primary text-white px-6 py-4 flex items-center justify-between border-b-2 border-accent">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-[#FAF8F5]" />
          </div>
          <span className="font-semibold text-sm">Nawins Blog Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setLocation("/blogs")} className="text-xs text-[#FAF8F5]/80 hover:text-white flex items-center gap-1.5 transition-colors">
            <Eye className="w-3.5 h-3.5" /> View Live Blog
          </button>
          <button onClick={() => { setAuthed(false); setPw(""); }} className="text-xs text-[#FAF8F5]/80 hover:text-red-300 flex items-center gap-1.5 transition-colors">
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {view === "list" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-brand-ink">Blog Posts</h2>
                <p className="text-sm text-muted-foreground">
                  {postsQuery.isLoading ? "Loading…" : `${posts.length} post${posts.length !== 1 ? "s" : ""} total`}
                </p>
              </div>
              <Button
                onClick={startCreate}
                className="rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold flex items-center gap-2 px-5"
              >
                <PlusCircle className="w-4 h-4" /> New Post
              </Button>
            </div>

            {!postsQuery.isLoading && posts.length === 0 ? (
              <Card className="p-10 text-center border border-brand-hairline">
                <BookOpen className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">No blog posts yet.</p>
                <p className="text-sm text-muted-foreground">Click "New Post" to publish your first article. Until then, the live blog page shows its built-in starter articles.</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {posts.map((post: any) => (
                  <Card key={post.id} className="p-5 border border-brand-hairline bg-white hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-4 flex-1 min-w-0">
                        <div className="w-20 h-16 rounded-lg overflow-hidden bg-brand-subtle flex-shrink-0 flex items-center justify-center">
                          {post.imageUrl ? (
                            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="text-xs font-semibold text-accent bg-brand-subtle border border-brand-hairline px-2 py-0.5 rounded-full">{post.category}</span>
                            {!!post.featured && (
                              <span className="text-xs font-semibold text-white bg-accent px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Star className="w-3 h-3" /> Featured
                              </span>
                            )}
                            {post.published === 0 && (
                              <span className="text-xs font-semibold text-muted-foreground bg-brand-subtle px-2 py-0.5 rounded-full">Draft</span>
                            )}
                            <span className="text-xs text-muted-foreground">{new Date(post.createdAt).toLocaleDateString()} · {post.readTime}</span>
                          </div>
                          <h3 className="font-bold text-brand-ink mb-1 leading-tight">{post.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                          <p className="text-[11px] text-muted-foreground mt-1">/blogs/{post.slug}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button onClick={() => startEdit(post)} className="rounded-lg border border-brand-hairline p-2 hover:bg-brand-subtle text-accent transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(post.id)} className="rounded-lg border border-red-100 p-2 hover:bg-red-50 text-red-500 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}

        {(view === "create" || view === "edit") && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setView("list")} className="text-brand-blue hover:text-brand-ink flex items-center gap-1.5 text-sm font-medium transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Posts
              </button>
              <span className="text-muted-foreground">/</span>
              <h2 className="text-xl font-bold text-brand-ink">{view === "create" ? "Create New Post" : "Edit Post"}</h2>
            </div>

            <Card className="p-7 border border-brand-hairline bg-white shadow-sm">
              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Article Title *</label>
                  <Input
                    value={form.title}
                    onChange={e => {
                      const title = e.target.value;
                      setForm(p => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));
                    }}
                    placeholder="e.g. Complete Guide to Studying in the UK 2026"
                    required
                    className="rounded-xl h-11"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">
                    URL Slug <span className="font-normal text-muted-foreground">(auto-generated — used in the article's web address: /blogs/your-slug)</span>
                  </label>
                  <Input
                    value={form.slug}
                    onChange={e => { setSlugTouched(true); setForm(p => ({ ...p, slug: slugify(e.target.value) })); }}
                    placeholder="auto-generated-from-title"
                    className="rounded-xl h-11 text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">
                    Featured Image URL <span className="font-normal text-muted-foreground">(shown on the listing page and at the top of the article)</span>
                  </label>
                  <Input
                    value={form.imageUrl}
                    onChange={e => setForm(p => ({ ...p, imageUrl: e.target.value }))}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="rounded-xl h-11"
                  />
                  {form.imageUrl && (
                    <div className="mt-3 h-32 w-full max-w-xs rounded-xl overflow-hidden border border-brand-hairline bg-brand-subtle">
                      <img src={form.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Category</label>
                    <Input value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} placeholder="e.g. Visa & Immigration" className="rounded-xl h-11" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Author</label>
                    <Input value={form.author} onChange={e => setForm(p => ({ ...p, author: e.target.value }))} placeholder="Nawins Education" className="rounded-xl h-11" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Read Time</label>
                    <Input value={form.readTime} onChange={e => setForm(p => ({ ...p, readTime: e.target.value }))} placeholder="5 min read" className="rounded-xl h-11" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Excerpt / Summary * <span className="font-normal text-muted-foreground">(shown on blog listing page)</span></label>
                  <textarea value={form.excerpt} onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} rows={3} required
                    placeholder="Write a 2-3 sentence summary that will appear on the blog listing page..."
                    className="w-full rounded-xl border border-brand-hairline bg-brand-subtle px-4 py-3 text-sm text-brand-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Full Article Content * <span className="font-normal text-muted-foreground">(the complete blog post — separate paragraphs with a blank line)</span></label>
                  <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} rows={14} required
                    placeholder="Write your full blog article content here. Use a blank line to separate paragraphs..."
                    className="w-full rounded-xl border border-brand-hairline bg-brand-subtle px-4 py-3 text-sm text-brand-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition" />
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <label className="flex items-center gap-2 text-sm text-brand-ink cursor-pointer">
                    <input type="checkbox" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} className="w-4 h-4 rounded accent-accent" />
                    Feature this post at the top of the blog
                  </label>
                  <label className="flex items-center gap-2 text-sm text-brand-ink cursor-pointer">
                    <input type="checkbox" checked={form.published} onChange={e => setForm(p => ({ ...p, published: e.target.checked }))} className="w-4 h-4 rounded accent-accent" />
                    Published (visible on the live site)
                  </label>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Button type="submit" disabled={isSaving} className="rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold px-8 h-11">
                    {isSaving ? "Saving…" : view === "create" ? "Publish Post" : "Save Changes"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setView("list")} className="rounded-xl h-11">
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
