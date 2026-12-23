import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ArticleReaderDialog({ article, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl gap-0 overflow-y-auto rounded-2xl border-border p-0">
        {article && (
          <>
            <div className="border-b border-border bg-olive-tint px-7 py-7">
              <DialogHeader className="space-y-2 text-left">
                <p className="font-heading text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold">
                  {article.category}
                </p>
                <DialogTitle className="font-bengali text-[24px] font-bold leading-snug text-olive-deep">
                  {article.title}
                </DialogTitle>
                <DialogDescription className="font-bengali text-[13.5px] text-ink/60">
                  {article.author} · {article.role}
                </DialogDescription>
              </DialogHeader>
            </div>
            <div className="px-7 py-7">
              <div className="space-y-4">
                {article.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-serif-bn text-[16.5px] leading-[1.95] text-ink/85"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {article.signature && (
                <p className="mt-7 border-t border-dashed border-border pt-5 font-bengali text-[15px] font-semibold text-olive">
                  {article.signature}
                </p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}