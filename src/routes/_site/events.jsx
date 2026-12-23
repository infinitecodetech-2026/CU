import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, CreditCard, MailCheck } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import EventCard from "@/components/events/EventCard";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/events")({
  head: () => ({
    meta: [
      { title: "Events & Registration — CU Batch 18" },
      {
        name: "description",
        content:
          "Upcoming CU Batch 18 family reunions, picnics and boat trips — view details and register online.",
      },
    ],
  }),
  component: EventsPage,
});

const STEPS = [
  {
    icon: CalendarCheck,
    title: "Choose an event",
    detail: "Open any event and read the schedule, venue and fee before you register.",
  },
  {
    icon: CreditCard,
    title: "Send the fee",
    detail: "Pay the registration fee to the batch treasurer's account or bKash number.",
  },
  {
    icon: MailCheck,
    title: "Await verification",
    detail: "The committee verifies the payment and confirms your seat by phone.",
  },
];

function EventsPage() {
  const { data } = useData();

  return (
    <div>
      <PageHeader
        eyebrow="Events & Registration"
        title="Upcoming Gatherings"
        bengali="আবার দেখা হবে প্রাণের উচ্ছ্বাসে"
        description="Register early so the committee can confirm your seat, food and family arrangements."
      />

      <section className="shell py-14">
        <div className="grid gap-5 md:grid-cols-2">
          {data.events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="mt-16 rounded-[1.75rem] border border-border bg-card p-7 sm:p-10">
          <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
            How registration works
          </p>
          <h2 className="mt-2 font-heading text-[24px] font-bold tracking-tight text-ink">
            Three simple steps
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-2xl bg-olive-tint p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-olive/10 text-olive">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                      Step {index + 1}
                    </span>
                  </div>
                  <p className="mt-3 font-heading text-[14.5px] font-bold text-ink">{step.title}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/55">{step.detail}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-6 font-bengali text-[13px] leading-relaxed text-ink/45">
            নিবন্ধন জমা দেওয়ার পর তা “Pending Payment Verification” হিসেবে সংরক্ষিত থাকে। কমিটি যাচাই
            করার পর নিশ্চিতকরণ জানানো হবে।
          </p>
        </div>
      </section>
    </div>
  );
}