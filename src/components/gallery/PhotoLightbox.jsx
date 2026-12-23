import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";

export default function PhotoLightbox({ photos, activeIndex, onOpenChange }) {
  const open = activeIndex !== null && activeIndex !== undefined;
  const photo = open ? photos[activeIndex] : null;

  const move = (direction) => {
    if (!open) return;
    onOpenChange((activeIndex + direction + photos.length) % photos.length);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => onOpenChange(next ? activeIndex : null)}>
      <DialogContent className="max-w-5xl gap-0 overflow-hidden rounded-2xl border-0 bg-[#0d1408] p-0">
        <DialogTitle className="sr-only">Archive photo</DialogTitle>
        {photo && (
          <div>
            <div className="relative bg-black">
              <Image
                src={photo.url}
                alt={photo.caption || "Archive photo"}
                className="max-h-[74vh] w-full"
                fittingType="fit"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <div className="flex items-center justify-between gap-4 bg-[#0d1408] px-5 py-4">
              <p className="font-bengali text-[14px] text-white/85">{photo.caption}</p>
              <span className="shrink-0 font-heading text-[11px] font-semibold tracking-[0.16em] text-white/40">
                {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}