import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import ArticleReaderDialog from "@/components/articles/ArticleReaderDialog";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/articles")({
  head: () => ({
    meta: [
      { title: "Articles & Messages — CU Batch 18" },
      {
        name: "description",
        content:
          "Messages from the Vice-Chancellor, the President and the General Secretary of CU Batch 18, plus published articles.",
      },
    ],
  }),
  component: ArticlesPage,
});

function ArticlesPage() {
  const { data } = useData();
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <div>
      <PageHeader
        eyebrow="Editorial"
        title="Articles & Messages"
        bengali="সম্পাদকের কথা, সভাপতির বাণী ও উপাচার্যের শুভেচ্ছা"
        description="The words that opened our directory — and everything the committee publishes next."
      />

      <section className="shell py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-32px_rgba(44,61,22,0.5)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-olive-soft px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-olive">
                  {article.category}
                </span>
                <span className="font-heading text-[10.5px] font-medium uppercase tracking-wider text-ink/35">
                  {article.dateLabel}
                </span>
              </div>

              <h2 className="mt-3 font-bengali text-[20px] font-bold leading-snug text-ink">
                {article.title}
              </h2>
              <p className="mt-2.5 font-serif-bn text-[14px] leading-[1.9] text-ink/60 line-clamp-4">
                {article.body[0]}
              </p>

              <div className="mt-auto pt-5">
                <p className="font-bengali text-[13.5px] font-semibold text-ink/80">
                  {article.author}
                </p>
                <p className="font-bengali text-[11.5px] text-ink/45">{article.role}</p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-olive/25 font-heading text-[12.5px] font-semibold text-olive transition hover:bg-olive-soft"
                >
                  Read Full Article <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {data.articles.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <p className="font-heading text-[15px] font-bold text-ink">No articles yet</p>
            <p className="mt-1.5 text-[13px] text-ink/50">
              The committee can publish new messages from the admin panel.
            </p>
          </div>
        )}
      </section>

      <ArticleReaderDialog
        article={activeArticle}
        open={Boolean(activeArticle)}
        onOpenChange={(open) => !open && setActiveArticle(null)}
      />
    </div>
  );
}