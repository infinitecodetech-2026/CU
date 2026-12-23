import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { Image } from "@/components/ui/image";
import EventRegistrationDialog from "./EventRegistrationDialog";

export default function EventCard({ event }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-30px_rgba(44,61,22,0.55)]">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          className="h-full w-full transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute right-4 top-4 overflow-hidden rounded-xl bg-white/95 text-center shadow-md ring-1 ring-black/5">
          <p className="bg-olive px-3 pb-1 pt-1.5 font-heading text-[15px] font-bold leading-none text-white">
            {event.day}
          </p>
          <p className="px-3 pb-1.5 pt-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink/60">
            {event.month} {event.year}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-[17px] font-bold leading-snug text-ink">{event.title}</h3>
        <p className="mt-2 font-bengali text-[13.5px] leading-relaxed text-ink/55 line-clamp-2">
          {event.description}
        </p>

        <div className="mt-4 space-y-1.5 text-[12.5px] text-ink/60">
          <p className="flex items-center gap-2">
            <CalendarDays className="h-3.5 w-3.5 text-olive/70" /> {event.dateLabel}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-olive/70" /> {event.location}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-dashed border-border pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-2.5 py-1 font-heading text-[12px] font-bold text-gold-dark">
            <Ticket className="h-3.5 w-3.5" /> {event.fee}
          </span>
        </div>

        <div className="mt-4">
          <EventRegistrationDialog event={event} />
        </div>
      </div>
    </article>
  );
}