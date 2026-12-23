import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { youtubeEmbedUrl, youtubeWatchUrl } from "@/lib/youtube";

export default function VideoTheater({ video, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl gap-0 overflow-hidden rounded-2xl border-0 bg-olive-deep p-0">
        <DialogTitle className="sr-only">{video?.title || "Archive video"}</DialogTitle>
        <div className="aspect-video w-full bg-black">
          {open && video && (
            <iframe
              src={youtubeEmbedUrl(video.youtubeId)}
              title={video.title}
              className="h-full w-full"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
        <div className="flex items-center justify-between gap-4 bg-olive-deep px-5 py-4">
          <p className="font-bengali text-[15px] font-semibold leading-snug text-white">
            {video?.title}
          </p>
          {video && (
            <a
              href={youtubeWatchUrl(video.youtubeId)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 font-heading text-[11px] font-semibold text-white/85 transition hover:bg-white/10"
            >
              Watch on YouTube <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}