import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Image } from "@/components/ui/image";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { useData } from "@/lib/store";

const EMPTY_FORM = { name: "", dept: "", phone: "", guests: "1", note: "" };

export default function EventRegistrationDialog({ event, triggerLabel = "View Details & Register" }) {
  const { addRegistration } = useData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const update = (field) => (changeEvent) =>
    setForm((current) => ({ ...current, [field]: changeEvent.target.value }));

  const handleSubmit = (submitEvent) => {
    submitEvent.preventDefault();
    addRegistration({
      eventId: event.id,
      eventTitle: event.title,
      name: form.name.trim(),
      dept: form.dept.trim(),
      phone: form.phone.trim(),
      guests: form.guests,
      note: form.note.trim(),
    });
    setForm(EMPTY_FORM);
    setOpen(false);
    toast.success("Registration Successful! (Pending Payment Verification)", {
      description: `${event.title} · ${event.fee}`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-11 w-full rounded-xl bg-olive text-[13px] font-semibold hover:bg-olive-dark">
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] max-w-2xl gap-0 overflow-y-auto rounded-2xl border-border p-0">
        <div className="relative h-40 w-full overflow-hidden sm:h-48">
          <Image src={event.image} alt={event.title} className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14210c]/85 to-transparent" />
          <div className="absolute inset-x-6 bottom-4">
            <DialogHeader className="space-y-1 text-left">
              <DialogTitle className="font-heading text-xl font-bold text-white sm:text-2xl">
                {event.title}
              </DialogTitle>
              <DialogDescription className="text-[12.5px] text-white/80">
                {event.dateLabel} · {event.location}
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        <div className="space-y-5 px-6 py-6">
          <p className="font-bengali text-[15px] leading-relaxed text-ink/70">{event.description}</p>

          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-olive-tint px-3 py-2.5">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink/45">Date</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                <CalendarDays className="h-3.5 w-3.5 text-olive" /> {event.dateLabel}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-olive-tint px-3 py-2.5">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink/45">Location</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                <MapPin className="h-3.5 w-3.5 text-olive" /> {event.location}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-gold-soft px-3 py-2.5">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink/45">Fee</p>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-gold-dark">
                <Ticket className="h-3.5 w-3.5" /> {event.fee}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-px flex-1 bg-border" />
              <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                Registration Form
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="reg-name" className="text-[12.5px] font-semibold text-ink/75">
                  Full name
                </Label>
                <Input
                  id="reg-name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="বন্ধুর নাম"
                  className="h-11"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-dept" className="text-[12.5px] font-semibold text-ink/75">
                  Department
                </Label>
                <Input
                  id="reg-dept"
                  value={form.dept}
                  onChange={update("dept")}
                  placeholder="বিভাগ"
                  className="h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-phone" className="text-[12.5px] font-semibold text-ink/75">
                  Mobile number
                </Label>
                <Input
                  id="reg-phone"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="01XXXXXXXXX"
                  className="h-11"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-guests" className="text-[12.5px] font-semibold text-ink/75">
                  Attending guests
                </Label>
                <Input
                  id="reg-guests"
                  type="number"
                  min="1"
                  max="10"
                  value={form.guests}
                  onChange={update("guests")}
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-note" className="text-[12.5px] font-semibold text-ink/75">
                Message to the committee (optional)
              </Label>
              <Textarea
                id="reg-note"
                value={form.note}
                onChange={update("note")}
                placeholder="কোনো বিশেষ অনুরোধ থাকলে লিখুন"
                className="min-h-[76px]"
              />
            </div>

            <Button
              type="submit"
              className="h-11 w-full rounded-xl bg-olive text-sm font-semibold hover:bg-olive-dark"
            >
              Submit Registration
            </Button>
            <p className="text-center text-[11.5px] leading-relaxed text-ink/45">
              Registrations are stored as pending until the committee verifies the payment.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}