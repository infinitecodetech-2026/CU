import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Images, PlayCircle } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionHeading from "@/components/site/SectionHeading";
import FolderCard from "@/components/gallery/FolderCard";
import VideoTheater from "@/components/gallery/VideoTheater";
import { youtubeThumbnail } from "@/lib/youtube";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/gallery/")({
  head: () => ({
    meta: [
      { title: "Media Gallery & Video Archive — CU Batch 18" },
      {
        name: "description",
        content:
          "Event-based photo folders and the CU Batch 18 video archive — tours, family reunions, the shuttle train and campus memories.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data } = useData();
  const [activeVideo, setActiveVideo] = useState(null);

  const allVideos = data.folders.flatMap((folder) =>
    folder.videos.map((video) => ({ ...video, folderTitle: folder.title, folderId: folder.id }))
  );
  const photoCount = data.folders.reduce((total, folder) => total + folder.photos.length, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Media Archive"
        title="Gallery & Video Archive"
        bengali="ছবি আর ভিডিওর পাতায় বন্দি আমাদের ক্যাম্পাস, ভ্রমণ ও পুনর্মিলনী"
        description="Every folder tells the story of a day we spent together. Open a folder to see its photos, or play the films straight from the archive."
      />

      <section className="shell py-14">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-olive-tint px-3.5 py-1.5 font-heading text-[12px] font-semibold text-olive">
            <Images className="h-3.5 w-3.5" /> {data.folders.length} folders
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-olive-tint px-3.5 py-1.5 font-heading text-[12px] font-semibold text-olive">
            {photoCount} photos
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-3.5 py-1.5 font-heading text-[12px] font-semibold text-gold-dark">
            <PlayCircle className="h-3.5 w-3.5" /> {allVideos.length} videos
          </span>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.folders.map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>
      </section>

      {allVideos.length > 0 && (
        <section className="shell pb-10">
          <SectionHeading
            eyebrow="Cinema of memories"
            title="Video Archive"
            description="Films from our tours and reunions — played right here, no downloads needed."
          />
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {allVideos.map((video) => (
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
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14210c]/90 via-[#14210c]/25 to-transparent" />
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
                  <p className="mt-1 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-soft">
                    {video.folderTitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-6 text-[12.5px] text-ink/45">
            Looking for a specific event?{" "}
            <Link to="/gallery" className="font-semibold text-olive underline-offset-2 hover:underline">
              Browse the folders above
            </Link>
            .
          </p>
        </section>
      )}

      <VideoTheater
        video={activeVideo}
        open={Boolean(activeVideo)}
        onOpenChange={(open) => !open && setActiveVideo(null)}
      />
    </div>
  );
}