import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionHeading from "@/components/site/SectionHeading";
import { Image } from "@/components/ui/image";
import { GateFrame, MonumentMotif, TrackLine } from "@/components/motifs/Motifs";
import { ABOUT_TEXT, IMAGES, MILESTONES } from "@/data/seed";

export const Route = createFileRoute("/_site/history")({
  head: () => ({
    meta: [
      { title: "About & History — CU Batch 18" },
      {
        name: "description",
        content:
          "The story of University of Chittagong Batch 18: campus years, the reunion journey and the milestones that kept the batch together.",
      },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About & History"
        title="One batch, one long friendship"
        bengali="চট্টগ্রাম বিশ্ববিদ্যালয় ব্যাচ-১৮ — একই ক্যাম্পাস, একই শাটল ট্রেন, একই পরিবার"
        description="From the first day at CU station to eight family reunions and a directory of 560 friends — this is how Batch 18 kept its bond alive."
      />

      <section className="shell py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-border">
            <Image
              src={IMAGES.gate}
              alt="University of Chittagong main gate"
              className="h-[300px] w-full sm:h-[380px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14210c]/85 to-transparent px-6 pb-5 pt-16">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-gold-soft">
                University of Chittagong
              </p>
              <p className="mt-1 font-bengali text-[17px] font-semibold text-white">
                প্রবেশপথ — যেখান থেকে শুরু হয়েছিল সব গল্প
              </p>
            </div>
          </div>

          <div>
            <GateFrame className="h-14 w-40 text-olive/25" />
            <h2 className="mt-4 font-heading text-[26px] font-bold leading-tight text-ink sm:text-[30px]">
              A batch that never really left campus
            </h2>
            <div className="mt-4 space-y-3.5">
              {ABOUT_TEXT.map((paragraph, index) => (
                <p key={index} className="font-bengali text-[15.5px] leading-[1.9] text-ink/70">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <TrackLine className="mt-16" />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((milestone) => (
            <div key={milestone.id} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-heading text-[26px] font-extrabold leading-none text-gold">
                {milestone.year}
              </p>
              <p className="mt-3 font-heading text-[14px] font-bold text-ink">{milestone.title}</p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/55">{milestone.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-4">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-olive/15 bg-olive-tint">
          <MonumentMotif className="pointer-events-none absolute -right-6 bottom-0 h-56 w-56 text-olive/10" />
          <div className="relative px-7 py-10 sm:px-12 sm:py-12">
            <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
              Remembering our own
            </p>
            <h2 className="mt-3 max-w-xl font-bengali text-[22px] font-bold leading-snug text-olive-deep sm:text-[26px]">
              বুদ্ধিজীবী চত্বরের পাশে দাঁড়িয়ে আমরা আমাদের হারানো বন্ধুদের স্মরণ করি
            </h2>
            <p className="mt-3 max-w-2xl font-bengali text-[14.5px] leading-relaxed text-ink/60">
              Every reunion begins with a moment of silence. The archive keeps the names and
              departments of the friends we lost, so no one is ever forgotten.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/memoriam"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-olive px-5 font-heading text-[13px] font-semibold text-white transition hover:bg-olive-dark"
              >
                Visit In Memoriam <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/committee"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-olive/25 px-5 font-heading text-[13px] font-semibold text-olive transition hover:bg-white"
              >
                Leadership timeline <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}