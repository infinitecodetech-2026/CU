import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Images, PlayCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import PhotoLightbox from "@/components/gallery/PhotoLightbox";
import VideoTheater from "@/components/gallery/VideoTheater";
import { youtubeThumbnail } from "@/lib/youtube";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/gallery/$folderId")({
  component: FolderPage,
});

function FolderPage() {
  const { folderId } = Route.useParams();
  const { data } = useData();
  const folder = data.folders.find((item) => item.id === folderId);
  const [photoIndex, setPhotoIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  if (!folder) {
    return (
      <div className="shell py-24 text-center">
        <p className="font-heading text-[22px] font-bold text-ink">This folder is not in the archive</p>
        <p className="mt-2 text-[14px] text-ink/55">
          It may have been removed by the committee.
        </p>
        <Link
          to="/gallery"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-olive px-5 font-heading text-[13px] font-semibold text-white hover:bg-olive-dark"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="shell pt-8">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 font-heading text-[12.5px] font-semibold text-ink/50 transition hover:text-olive"
        >
          <ArrowLeft className="h-4 w-4" /> All folders
        </Link>

        <div className="relative mt-5 overflow-hidden rounded-[1.75rem] border border-border">
          <Image
            src={folder.cover}
            alt={folder.title}
            className="h-[280px] w-full sm:h-[360px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14210c]/90 via-[#14210c]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-heading text-[10.5px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                <Images className="h-3.5 w-3.5" /> {folder.photos.length} photos
              </span>
              {folder.videos.length > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-heading text-[10.5px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  <PlayCircle className="h-3.5 w-3.5" /> {folder.videos.length} video
                </span>
              )}
            </div>
            <h1 className="mt-3 font-heading text-[30px] font-extrabold leading-tight text-white sm:text-[38px]">
              {folder.title}
            </h1>
            <p className="mt-3 max-w-2xl font-bengali text-[15.5px] leading-[1.85] text-white/80">
              {folder.description}
            </p>
          </div>
        </div>
      </section>

      {folder.videos.length > 0 && (
        <section className="shell py-12">
          <h2 className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
            Videos in this folder
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {folder.videos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group relative overflow-hidden rounded-2xl border border-border bg-olive-deep text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={youtubeThumbnail(video.youtubeId)}
                    alt={video.title}
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14210c]/90 via-[#14210c]/20 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-olive shadow-xl transition group-hover:scale-105">
                      <PlayCircle className="h-7 w-7" />
                    </span>
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-bengali text-[15.5px] font-semibold leading-snug text-white">
                    {video.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="shell pb-10 pt-6">
        <h2 className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
          Photo archive
        </h2>
        {folder.photos.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-border bg-card px-5 py-10 text-center text-[13.5px] text-ink/45">
            No photos in this folder yet.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {folder.photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setPhotoIndex(index)}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left"
              >
                <Image
                  src={photo.url}
                  alt={photo.caption || folder.title}
                  className="h-60 w-full transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="absolute inset-x-0 bottom-0 translate-y-2 p-4 font-bengali text-[13px] text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        )}
        <p className="mt-6 text-[12px] text-ink/40">
          Click any photo to open it full screen. Use the arrows to move through the folder.
        </p>
      </section>

      <PhotoLightbox
        photos={folder.photos}
        activeIndex={photoIndex}
        onOpenChange={setPhotoIndex}
      />
      <VideoTheater
        video={activeVideo}
        open={Boolean(activeVideo)}
        onOpenChange={(open) => !open && setActiveVideo(null)}
      />
    </div>
  );
}