import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flower2, Images, TrainFront, Users } from "lucide-react";
import HeroCarousel from "@/components/site/HeroCarousel";
import SectionHeading from "@/components/site/SectionHeading";
import EventCard from "@/components/events/EventCard";
import FolderCard from "@/components/gallery/FolderCard";
import { TrackLine } from "@/components/motifs/Motifs";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "CU Batch 18 — এসো মিলি প্রাণের উচ্ছ্বাসে" },
      {
        name: "description",
        content:
          "The digital home of University of Chittagong Batch 18 alumni — reunion events, media archive, member directory, committee history and remembrances.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data } = useData();
  const mediaCount = data.folders.reduce(
    (total, folder) => total + folder.photos.length + folder.videos.length,
    0
  );

  const stats = [
    { id: "friends", icon: Users, value: "560+", label: "Registered Friends" },
    { id: "reunion", icon: TrainFront, value: "8th", label: "Family Reunion" },
    { id: "archive", icon: Images, value: String(mediaCount), label: "Centralized Media Archive" },
    { id: "memoriam", icon: Flower2, value: String(data.memoriam.length), label: "Remembered Forever" },
  ];

  return (
    <div>
      <HeroCarousel />

      <section className="shell mt-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-3 sm:gap-4 sm:p-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex items-center gap-3 rounded-xl bg-olive-tint/70 px-4 py-4"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-olive/10 text-olive">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="font-heading text-[22px] font-extrabold leading-none text-olive">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11.5px] font-medium leading-tight text-ink/55">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="shell mt-20">
        <SectionHeading
          eyebrow="Save the date"
          title="Upcoming Events"
          description="Two gatherings are already on the calendar. Register early so the committee can confirm your seat."
          action={
            <Link
              to="/events"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-olive/25 px-4 font-heading text-[12.5px] font-semibold text-olive transition hover:bg-olive-soft"
            >
              All events <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {data.events.slice(0, 2).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <SectionHeading
          eyebrow="Media archive"
          title="Featured Gallery Folders"
          description="Every tour, reunion and campus memory kept in one place — photos and films together."
          action={
            <Link
              to="/gallery"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-olive px-4 font-heading text-[12.5px] font-semibold text-white transition hover:bg-olive-dark"
            >
              View All Gallery <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.folders.slice(0, 4).map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <SectionHeading
          eyebrow="From the editorial desk"
          title="Latest News & Messages"
          description="Words from our Vice-Chancellor, President and General Secretary."
          action={
            <Link
              to="/articles"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-olive/25 px-4 font-heading text-[12.5px] font-semibold text-olive transition hover:bg-olive-soft"
            >
              Read all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {data.articles.slice(0, 3).map((article) => (
            <Link
              key={article.id}
              to="/articles"
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-32px_rgba(44,61,22,0.5)]"
            >
              <span className="inline-flex w-fit items-center rounded-full bg-olive-soft px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-olive">
                {article.category}
              </span>
              <h3 className="mt-3 font-bengali text-[19px] font-semibold leading-snug text-ink transition-colors group-hover:text-olive">
                {article.title}
              </h3>
              <p className="mt-2 font-bengali text-[13.5px] leading-relaxed text-ink/55 line-clamp-3">
                {article.body[0]}
              </p>
              <div className="mt-auto pt-5">
                <p className="font-bengali text-[13px] font-semibold text-ink/80">{article.author}</p>
                <p className="font-bengali text-[11.5px] text-ink/45">{article.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <TrackLine />
        <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-olive/15 bg-olive-tint">
          <div className="flex flex-col items-start gap-6 px-7 py-10 sm:px-12 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
                Member directory
              </p>
              <h2 className="mt-2 font-bengali text-[24px] font-bold leading-snug text-olive-deep sm:text-[28px]">
                ব্যাচ-১৮ এখন বন্ধুত্বে ভালোবাসায় নির্ভর থাকার একমাত্র ঠিকানা
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/60">
                Search 560+ friends by name, department, profession, blood group or address — and
                reconnect in a few taps.
              </p>
            </div>
            <Link
              to="/directory"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-olive px-6 font-heading text-[13.5px] font-bold text-white shadow-sm transition hover:bg-olive-dark"
            >
              Find a Friend <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}