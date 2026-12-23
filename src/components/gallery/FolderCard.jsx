import { Link } from "@tanstack/react-router";
import { Images, PlayCircle } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function FolderCard({ folder }) {
  return (
    <Link
      to="/gallery/$folderId"
      params={{ folderId: folder.id }}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-30px_rgba(44,61,22,0.55)]"
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={folder.cover}
          alt={folder.title}
          className="h-full w-full transition duration-700 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <div className="absolute inset-x-4 bottom-3 flex items-center gap-3 font-heading text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <Images className="h-3.5 w-3.5" /> {folder.photos.length} photos
          </span>
          {folder.videos.length > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <PlayCircle className="h-3.5 w-3.5" /> {folder.videos.length} video
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-[16.5px] font-bold text-ink transition-colors group-hover:text-olive">
          {folder.title}
        </h3>
        <p className="mt-1.5 font-bengali text-[13px] leading-relaxed text-ink/55 line-clamp-2">
          {folder.description}
        </p>
      </div>
    </Link>
  );
}