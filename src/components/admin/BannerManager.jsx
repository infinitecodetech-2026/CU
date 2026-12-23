import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyNote, ImageField, PanelCard, TextAreaField, TextField } from "@/components/admin/AdminUi";
import { useData } from "@/lib/store";

const EMPTY = {
  eyebrow: "",
  title: "",
  subtitle: "",
  description: "",
  ctaLabel: "",
  ctaTo: "/events",
  image: "",
};

function BannerRow({ banner }) {
  const { updateBanner, deleteBanner } = useData();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(banner);

  const set = (field) => (value) => setDraft((current) => ({ ...current, [field]: value }));

  const save = () => {
    updateBanner(banner.id, draft);
    setEditing(false);
    toast.success("Banner updated on the live site.");
  };

  return (
    <div className="rounded-xl border border-[#E1E6D6] p-3">
      <div className="flex items-start gap-3">
        {banner.image ? (
          <img
            src={banner.image}
            alt={banner.title}
            className="h-16 w-24 shrink-0 rounded-lg border border-[#E1E6D6] object-cover"
          />
        ) : (
          <div className="h-16 w-24 shrink-0 rounded-lg border border-dashed border-[#E1E6D6]" />
        )}
        <div className="min-w-0 flex-1">
          <p className="font-heading text-[13px] font-bold text-ink">{banner.title || "Untitled slide"}</p>
          <p className="mt-0.5 font-bengali text-[12px] text-ink/50">{banner.subtitle}</p>
          <p className="mt-1 font-heading text-[10.5px] uppercase tracking-wider text-ink/35">
            {banner.ctaLabel} → {banner.ctaTo}
          </p>
        </div>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setEditing((value) => !value)}
            aria-label="Edit banner"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E1E6D6] text-ink/50 transition hover:text-olive"
          >
            {editing ? <X className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              deleteBanner(banner.id);
              toast.success("Banner removed.");
            }}
            aria-label="Delete banner"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E1E6D6] text-ink/40 transition hover:border-destructive/40 hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {editing && (
        <div className="mt-4 grid gap-3 border-t border-dashed border-[#E1E6D6] pt-4 sm:grid-cols-2">
          <TextField label="Eyebrow" value={draft.eyebrow} onChange={set("eyebrow")} />
          <TextField label="Title" value={draft.title} onChange={set("title")} />
          <TextField label="Bengali subtitle" value={draft.subtitle} onChange={set("subtitle")} />
          <TextField label="Button label" value={draft.ctaLabel} onChange={set("ctaLabel")} />
          <TextField label="Button link" value={draft.ctaTo} onChange={set("ctaTo")} />
          <div className="sm:col-span-2">
            <TextAreaField label="Description" value={draft.description} onChange={set("description")} />
          </div>
          <div className="sm:col-span-2">
            <ImageField label="Banner image" value={draft.image} onChange={set("image")} />
          </div>
          <div className="sm:col-span-2">
            <Button onClick={save} className="h-9 rounded-lg bg-olive text-[12px] font-semibold hover:bg-olive-dark">
              Save changes
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BannerManager() {
  const { data, addBanner } = useData();
  const [form, setForm] = useState(EMPTY);
  const set = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const handleAdd = (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      toast.error("A slide needs a title.");
      return;
    }
    addBanner({ ...form, title: form.title.trim() });
    setForm(EMPTY);
    toast.success("New banner slide published.");
  };

  return (
    <div className="space-y-5">
      <PanelCard
        title="Hero banner slides"
        description="The four slides on the home page carousel. Changes appear immediately."
      >
        <div className="space-y-3">
          {data.banners.length === 0 ? (
            <EmptyNote>No banner slides yet. Add the first one below.</EmptyNote>
          ) : (
            data.banners.map((banner) => <BannerRow key={banner.id} banner={banner} />)
          )}
        </div>
      </PanelCard>

      <PanelCard title="Add a banner slide" description="Keep the title short so it stays readable on phones.">
        <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-2">
          <TextField label="Eyebrow" value={form.eyebrow} onChange={set("eyebrow")} placeholder="Campus Archive" />
          <TextField label="Title" value={form.title} onChange={set("title")} placeholder="Reunion 2028" required />
          <TextField label="Bengali subtitle" value={form.subtitle} onChange={set("subtitle")} placeholder="আবার দেখা হবে" />
          <TextField label="Button label" value={form.ctaLabel} onChange={set("ctaLabel")} placeholder="Register Now" />
          <TextField label="Button link" value={form.ctaTo} onChange={set("ctaTo")} placeholder="/events" />
          <div className="sm:col-span-2">
            <TextAreaField label="Description" value={form.description} onChange={set("description")} />
          </div>
          <div className="sm:col-span-2">
            <ImageField label="Banner image" value={form.image} onChange={set("image")} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="h-10 rounded-lg bg-olive px-5 text-[12.5px] font-semibold hover:bg-olive-dark">
              Publish slide
            </Button>
          </div>
        </form>
      </PanelCard>
    </div>
  );
}