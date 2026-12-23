import { useState } from "react";
import { toast } from "sonner";
import { PlayCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyNote, ImageField, PanelCard, TextAreaField, TextField } from "@/components/admin/AdminUi";
import { extractYouTubeId, youtubeThumbnail } from "@/lib/youtube";
import { useData } from "@/lib/store";

export default function GalleryManager() {
  const { data, addFolder, deleteFolder, addPhoto, deletePhoto, addVideo, deleteVideo } = useData();
  const [selectedId, setSelectedId] = useState(data.folders[0]?.id ?? null);
  const [folderForm, setFolderForm] = useState({ title: "", description: "", cover: "" });
  const [photoForm, setPhotoForm] = useState({ url: "", caption: "" });
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");

  const selected = data.folders.find((folder) => folder.id === selectedId) || data.folders[0];
  const detectedVideoId = extractYouTubeId(videoUrl);

  const handleFolder = (event) => {
    event.preventDefault();
    if (!folderForm.title.trim()) {
      toast.error("A folder needs a title.");
      return;
    }
    const id = addFolder({
      title: folderForm.title.trim(),
      description: folderForm.description.trim(),
      cover: folderForm.cover,
    });
    setSelectedId(id);
    setFolderForm({ title: "", description: "", cover: "" });
    toast.success("Folder created — add photos and videos to it.");
  };

  const handlePhoto = (event) => {
    event.preventDefault();
    if (!selected) return;
    if (!photoForm.url.trim()) {
      toast.error("Add an image URL or upload a file first.");
      return;
    }
    addPhoto(selected.id, { url: photoForm.url.trim(), caption: photoForm.caption.trim() });
    setPhotoForm({ url: "", caption: "" });
    toast.success("Photo added to the folder.");
  };

  const handleVideo = (event) => {
    event.preventDefault();
    if (!selected) return;
    if (!detectedVideoId) {
      toast.error("That does not look like a YouTube link.");
      return;
    }
    addVideo(selected.id, {
      youtubeId: detectedVideoId,
      title: videoTitle.trim() || "Batch 18 archive video",
    });
    setVideoUrl("");
    setVideoTitle("");
    toast.success("Video embedded in the folder.");
  };

  return (
    <div className="space-y-5">
      <PanelCard
        title="Event folders"
        description="Each folder holds the photos and films of one tour, reunion or campus memory."
        action={
          <div className="flex flex-wrap gap-1.5">
            {data.folders.map((folder) => (
              <button
                key={folder.id}
                type="button"
                onClick={() => setSelectedId(folder.id)}
                className={`rounded-full px-3 py-1.5 font-heading text-[11.5px] font-semibold transition ${
                  selected?.id === folder.id
                    ? "bg-olive text-white"
                    : "border border-[#E1E6D6] text-ink/55 hover:text-olive"
                }`}
              >
                {folder.title}
              </button>
            ))}
          </div>
        }
      >
        {selected ? (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4 rounded-xl bg-olive-tint p-4">
              <div>
                <p className="font-heading text-[13px] font-bold text-ink">{selected.title}</p>
                <p className="mt-1 font-bengali text-[12px] leading-relaxed text-ink/55">
                  {selected.description}
                </p>
                <p className="mt-2 font-heading text-[10.5px] uppercase tracking-wider text-ink/40">
                  {selected.photos.length} photos · {selected.videos.length} videos
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  deleteFolder(selected.id);
                  setSelectedId(null);
                  toast.success("Folder deleted.");
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E1E6D6] bg-white px-2.5 font-heading text-[11px] font-semibold text-ink/50 transition hover:border-destructive/40 hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete folder
              </button>
            </div>

            <div>
              <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-ink/40">
                Photos
              </h3>
              {selected.photos.length === 0 ? (
                <div className="mt-3">
                  <EmptyNote>No photos in this folder yet.</EmptyNote>
                </div>
              ) : (
                <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {selected.photos.map((photo) => (
                    <div key={photo.id} className="group relative overflow-hidden rounded-lg border border-[#E1E6D6]">
                      <img src={photo.url} alt={photo.caption} className="h-28 w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          deletePhoto(selected.id, photo.id);
                          toast.success("Photo removed.");
                        }}
                        aria-label="Delete photo"
                        className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-ink/60 transition hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <p className="truncate px-2 py-1.5 font-bengali text-[11px] text-ink/60">
                        {photo.caption}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handlePhoto} className="grid gap-3 rounded-xl border border-dashed border-[#E1E6D6] p-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <ImageField label="Photo" value={photoForm.url} onChange={(value) => setPhotoForm((current) => ({ ...current, url: value }))} />
              </div>
              <TextField
                label="Caption (Bengali)"
                value={photoForm.caption}
                onChange={(value) => setPhotoForm((current) => ({ ...current, caption: value }))}
                placeholder="ছবির বর্ণনা"
              />
              <div className="flex items-end">
                <Button type="submit" className="h-10 w-full rounded-lg bg-olive text-[12px] font-semibold hover:bg-olive-dark">
                  Add photo
                </Button>
              </div>
            </form>

            <div>
              <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-ink/40">
                Videos
              </h3>
              {selected.videos.length === 0 ? (
                <div className="mt-3">
                  <EmptyNote>No videos in this folder yet.</EmptyNote>
                </div>
              ) : (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {selected.videos.map((video) => (
                    <div key={video.id} className="flex gap-3 rounded-xl border border-[#E1E6D6] p-2.5">
                      <img
                        src={youtubeThumbnail(video.youtubeId)}
                        alt={video.title}
                        className="h-16 w-24 shrink-0 rounded-md object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-bengali text-[12px] font-semibold leading-snug text-ink line-clamp-2">
                          {video.title}
                        </p>
                        <p className="mt-1 font-heading text-[10.5px] uppercase tracking-wider text-ink/35">
                          {video.youtubeId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteVideo(selected.id, video.id);
                          toast.success("Video removed.");
                        }}
                        aria-label="Delete video"
                        className="self-start rounded-md p-1.5 text-ink/40 transition hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleVideo} className="grid gap-3 rounded-xl border border-dashed border-[#E1E6D6] p-4">
              <TextField
                label="YouTube link"
                value={videoUrl}
                onChange={setVideoUrl}
                placeholder="https://www.youtube.com/watch?v=… or youtu.be/… or /shorts/…"
              />
              <TextField
                label="Video title (Bengali)"
                value={videoTitle}
                onChange={setVideoTitle}
                placeholder="ভিডিওর শিরোনাম"
              />
              {videoUrl && (
                <div className="flex items-center gap-3 rounded-lg bg-olive-tint p-2.5">
                  {detectedVideoId ? (
                    <>
                      <img
                        src={youtubeThumbnail(detectedVideoId)}
                        alt="Video preview"
                        className="h-14 w-24 rounded object-cover"
                      />
                      <p className="font-heading text-[11.5px] font-semibold text-olive">
                        Video ID detected: {detectedVideoId}
                      </p>
                    </>
                  ) : (
                    <p className="font-heading text-[11.5px] font-semibold text-destructive">
                      No YouTube ID found in that link.
                    </p>
                  )}
                </div>
              )}
              <Button
                type="submit"
                disabled={!detectedVideoId}
                className="h-10 w-fit rounded-lg bg-olive px-5 text-[12px] font-semibold hover:bg-olive-dark disabled:opacity-40"
              >
                <PlayCircle className="mr-1.5 h-3.5 w-3.5" /> Embed video
              </Button>
            </form>
          </div>
        ) : (
          <EmptyNote>Create a folder below to start the archive.</EmptyNote>
        )}
      </PanelCard>

      <PanelCard title="Create a new folder" description="Give it a title, a short story and a cover photo.">
        <form onSubmit={handleFolder} className="grid gap-3 sm:grid-cols-2">
          <TextField
            label="Folder title"
            value={folderForm.title}
            onChange={(value) => setFolderForm((current) => ({ ...current, title: value }))}
            placeholder="Sylhet Tour 2027"
            required
          />
          <div className="sm:col-span-2">
            <TextAreaField
              label="Description (Bengali)"
              value={folderForm.description}
              onChange={(value) => setFolderForm((current) => ({ ...current, description: value }))}
              placeholder="ভ্রমণের সংক্ষিপ্ত বিবরণ"
            />
          </div>
          <div className="sm:col-span-2">
            <ImageField
              label="Cover image"
              value={folderForm.cover}
              onChange={(value) => setFolderForm((current) => ({ ...current, cover: value }))}
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="h-10 rounded-lg bg-olive px-5 text-[12.5px] font-semibold hover:bg-olive-dark">
              Create folder
            </Button>
          </div>
        </form>
      </PanelCard>
    </div>
  );
}