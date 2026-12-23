import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyNote, ImageField, PanelCard, TextAreaField, TextField } from "@/components/admin/AdminUi";
import { useData } from "@/lib/store";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const EMPTY = {
  title: "",
  date: "",
  location: "",
  fee: "",
  description: "",
  image: "",
};

function toEventPayload(form) {
  const [year, month, day] = form.date.split("-");
  const monthName = MONTHS[Number(month) - 1] || "";
  return {
    title: form.title.trim(),
    day: day || "",
    month: monthName,
    year: year || "",
    dateLabel: `${Number(day)} ${monthName} ${year}`,
    location: form.location.trim(),
    fee: form.fee.trim(),
    description: form.description.trim(),
    image: form.image,
    highlights: [],
  };
}

export default function EventManager() {
  const { data, addEvent, updateEvent, deleteEvent, deleteRegistration } = useData();
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const set = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const startEdit = (event) => {
    setEditingId(event.id);
    setForm({
      title: event.title,
      date: `${event.year}-${String(MONTHS.indexOf(event.month) + 1).padStart(2, "0")}-${String(event.day).padStart(2, "0")}`,
      location: event.location,
      fee: event.fee,
      description: event.description,
      image: event.image,
    });
  };

  const reset = () => {
    setEditingId(null);
    setForm(EMPTY);
  };

  const handleSubmit = (submitEvent) => {
    submitEvent.preventDefault();
    if (!form.title.trim() || !form.date) {
      toast.error("An event needs a title and a date.");
      return;
    }
    const payload = toEventPayload(form);
    if (editingId) {
      updateEvent(editingId, payload);
      toast.success("Event updated on the public page.");
    } else {
      addEvent({ ...payload, highlights: ["Registration open", "Family welcome"] });
      toast.success("New event published.");
    }
    reset();
  };

  return (
    <div className="space-y-5">
      <PanelCard
        title={editingId ? "Edit event" : "Create an event"}
        description="The date badge, fee and location appear on the public events page."
        action={
          editingId ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E1E6D6] px-2.5 font-heading text-[11px] font-semibold text-ink/50 hover:text-olive"
            >
              <X className="h-3.5 w-3.5" /> Cancel edit
            </button>
          ) : null
        }
      >
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
          <TextField label="Event title" value={form.title} onChange={set("title")} placeholder="10th Family Reunion" required />
          <TextField label="Date" type="date" value={form.date} onChange={set("date")} required />
          <TextField label="Location" value={form.location} onChange={set("location")} placeholder="Chittagong University Campus" />
          <TextField label="Fee" value={form.fee} onChange={set("fee")} placeholder="2,000 BDT" />
          <div className="sm:col-span-2">
            <TextAreaField label="Description (Bengali)" value={form.description} onChange={set("description")} />
          </div>
          <div className="sm:col-span-2">
            <ImageField label="Event image" value={form.image} onChange={set("image")} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="h-10 rounded-lg bg-olive px-5 text-[12.5px] font-semibold hover:bg-olive-dark">
              {editingId ? "Save changes" : "Publish event"}
            </Button>
          </div>
        </form>
      </PanelCard>

      <PanelCard title="Published events" description="Edit or remove an event at any time.">
        <div className="space-y-3">
          {data.events.length === 0 ? (
            <EmptyNote>No events published yet.</EmptyNote>
          ) : (
            data.events.map((event) => (
              <div key={event.id} className="flex items-center gap-3 rounded-xl border border-[#E1E6D6] p-3">
                {event.image && (
                  <img src={event.image} alt={event.title} className="h-14 w-20 rounded-lg object-cover" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-[13px] font-bold text-ink">{event.title}</p>
                  <p className="mt-0.5 font-heading text-[11.5px] text-ink/45">
                    {event.dateLabel} · {event.location} · {event.fee}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startEdit(event)}
                  aria-label="Edit event"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E1E6D6] text-ink/50 hover:text-olive"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteEvent(event.id);
                    toast.success("Event removed.");
                  }}
                  aria-label="Delete event"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E1E6D6] text-ink/40 hover:border-destructive/40 hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </PanelCard>

      <PanelCard
        title="Registrations"
        description="Submitted from the public event forms — pending until the committee verifies payment."
      >
        {data.registrations.length === 0 ? (
          <EmptyNote>No registrations yet. Submit one from an event on the public site.</EmptyNote>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#E1E6D6]">
                  {["Name", "Event", "Phone", "Guests", "Status", ""].map((heading) => (
                    <th
                      key={heading}
                      className="py-2 pr-3 font-heading text-[10.5px] font-bold uppercase tracking-wider text-ink/40"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.registrations.map((registration) => (
                  <tr key={registration.id} className="border-b border-[#EEF1E6] last:border-0">
                    <td className="py-2.5 pr-3 font-bengali text-[12.5px] font-semibold text-ink">
                      {registration.name}
                    </td>
                    <td className="py-2.5 pr-3 font-bengali text-[12px] text-ink/60">
                      {registration.eventTitle}
                    </td>
                    <td className="py-2.5 pr-3 font-heading text-[12px] text-ink/60">{registration.phone}</td>
                    <td className="py-2.5 pr-3 font-heading text-[12px] text-ink/60">{registration.guests}</td>
                    <td className="py-2.5 pr-3">
                      <span className="inline-flex rounded-full bg-gold-soft px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                        {registration.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          deleteRegistration(registration.id);
                          toast.success("Registration removed.");
                        }}
                        aria-label="Delete registration"
                        className="rounded-md p-1.5 text-ink/40 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PanelCard>
    </div>
  );
}