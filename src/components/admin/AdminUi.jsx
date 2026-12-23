import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { readImageAsDataUrl } from "@/lib/readImageAsDataUrl";

export function PanelCard({ title, description, action, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-[#E1E6D6] bg-white p-5 sm:p-6 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-[15px] font-bold text-ink">{title}</h2>
          {description && (
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink/50">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function TextField({ label, value, onChange, placeholder, type = "text", required }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[12px] font-semibold text-ink/70">{label}</Label>
      <Input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="h-10 bg-white text-[13px]"
      />
    </div>
  );
}

export function TextAreaField({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[12px] font-semibold text-ink/70">{label}</Label>
      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="bg-white text-[13px]"
      />
    </div>
  );
}

export function ImageField({ label = "Image", value, onChange }) {
  const [busy, setBusy] = useState(false);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await readImageAsDataUrl(file);
      onChange(dataUrl);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  };

  return (
    <div className="space-y-1.5">
      <Label className="text-[12px] font-semibold text-ink/70">{label}</Label>
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste an image URL"
        className="h-10 bg-white text-[13px]"
      />
      <div className="flex items-center gap-3">
        <label className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-[#E1E6D6] px-3 font-heading text-[11.5px] font-semibold text-ink/60 transition hover:border-olive/40 hover:text-olive">
          {busy ? "Reading…" : "Upload from device"}
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </label>
        {value && (
          <img
            src={value}
            alt="Selected preview"
            className="h-10 w-16 rounded-md border border-[#E1E6D6] object-cover"
          />
        )}
      </div>
    </div>
  );
}

export function EmptyNote({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-[#E1E6D6] px-4 py-8 text-center text-[12.5px] text-ink/40">
      {children}
    </p>
  );
}