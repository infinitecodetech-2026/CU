import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyNote, PanelCard, TextAreaField, TextField } from "@/components/admin/AdminUi";
import { useData } from "@/lib/store";

const EMPTY = { title: "", author: "", role: "", category: "Message", body: "" };

export default function ArticleManager() {
  const { data, addArticle, deleteArticle } = useData();
  const [form, setForm] = useState(EMPTY);
  const set = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const paragraphs = form.body
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (!form.title.trim() || paragraphs.length === 0) {
      toast.error("Add a title and at least one paragraph.");
      return;
    }
    addArticle({
      title: form.title.trim(),
      author: form.author.trim() || "ব্যাচ-১৮ কমিটি",
      role: form.role.trim(),
      category: form.category,
      dateLabel: "Just published",
      body: paragraphs,
      signature: form.author.trim() ? `${form.author.trim()} — ${form.role.trim()}` : "",
    });
    setForm(EMPTY);
    toast.success("Article published to the public page.");
  };

  return (
    <div className="space-y-5">
      <PanelCard title="Publish an article" description="Split paragraphs with a new line. Each becomes a separate paragraph.">
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
          <TextField label="Title (Bengali)" value={form.title} onChange={set("title")} placeholder="নতুন বার্তা" required />
          <TextField label="Category" value={form.category} onChange={set("category")} placeholder="Message" />
          <TextField label="Author (Bengali)" value={form.author} onChange={set("author")} placeholder="লেখকের নাম" />
          <TextField label="Role / designation" value={form.role} onChange={set("role")} placeholder="সাধারণ সম্পাদক, ব্যাচ-১৮" />
          <div className="sm:col-span-2">
            <TextAreaField label="Body" value={form.body} onChange={set("body")} rows={7} placeholder="প্রতিটি অনুচ্ছেদ নতুন লাইনে লিখুন" />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="h-10 rounded-lg bg-olive px-5 text-[12.5px] font-semibold hover:bg-olive-dark">
              Publish article
            </Button>
          </div>
        </form>
      </PanelCard>

      <PanelCard title="Published articles" description="Everything listed on the Articles & Messages page.">
        <div className="space-y-3">
          {data.articles.length === 0 ? (
            <EmptyNote>No articles published yet.</EmptyNote>
          ) : (
            data.articles.map((article) => (
              <div key={article.id} className="flex items-start gap-3 rounded-xl border border-[#E1E6D6] p-3">
                <span className="mt-0.5 inline-flex shrink-0 rounded-full bg-olive-soft px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-olive">
                  {article.category}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bengali text-[13px] font-bold leading-snug text-ink">{article.title}</p>
                  <p className="mt-0.5 font-bengali text-[11.5px] text-ink/45">
                    {article.author} · {article.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteArticle(article.id);
                    toast.success("Article removed.");
                  }}
                  aria-label="Delete article"
                  className="rounded-md p-1.5 text-ink/40 transition hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </PanelCard>
    </div>
  );
}