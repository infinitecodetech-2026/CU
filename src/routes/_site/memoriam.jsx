import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Input } from "@/components/ui/input";
import { MonumentMotif, TrackLine } from "@/components/motifs/Motifs";
import { DEDICATION, IMAGES } from "@/data/seed";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/memoriam")({
  head: () => ({
    meta: [
      { title: "In Memoriam — CU Batch 18" },
      {
        name: "description",
        content:
          "A tribute to the 71 departed friends of University of Chittagong Batch 18, remembered with respect and love.",
      },
    ],
  }),
  component: MemoriamPage,
});

function MemoriamPage() {
  const { data } = useData();
  const [query, setQuery] = useState("");

  const friends = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return data.memoriam;
    return data.memoriam.filter(
      (friend) =>
        friend.name.toLowerCase().includes(term) || friend.dept.toLowerCase().includes(term)
    );
  }, [data.memoriam, query]);

  return (
    <div className="bg-[#F7F8F3]">
      <section className="relative overflow-hidden border-b border-border bg-olive-deep">
        <Image
          src={IMAGES.monument}
          alt="University of Chittagong monument at dawn"
          className="absolute inset-0 h-full w-full opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1b270f]/85 via-[#1b270f]/75 to-[#1b270f]/95" />
        <MonumentMotif className="pointer-events-none absolute -right-10 top-10 h-64 w-64 text-white/10" />
        <div className="shell relative py-20 text-center">
          <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.26em] text-gold-soft">
            In Memoriam
          </p>
          <h1 className="mx-auto mt-4 max-w-2xl font-bengali text-[28px] font-bold leading-snug text-white sm:text-[36px]">
            প্রয়াত বন্ধুদের অম্লান স্মৃতির প্রতি গভীর শ্রদ্ধা
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-bengali text-[15px] leading-[1.95] text-white/70">
            {DEDICATION}
          </p>
          <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-heading text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white/75">
            {data.memoriam.length} friends remembered
          </p>
        </div>
      </section>

      <section className="shell py-14">
        <div className="mx-auto max-w-md">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a name or department"
              aria-label="Search departed friends"
              className="h-11 bg-white pl-10"
            />
          </div>
        </div>

        <TrackLine className="mt-10" />

        <div className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="flex items-center gap-3 rounded-xl border border-border/70 bg-white/80 px-4 py-3 transition hover:border-olive/25 hover:bg-white"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-olive-tint font-bengali text-[12px] font-semibold text-olive/70">
                {friend.label}
              </span>
              <div className="min-w-0">
                <p className="font-bengali text-[14.5px] font-medium leading-snug text-ink/85">
                  বন্ধু {friend.name}
                </p>
                <p className="font-bengali text-[11.5px] text-ink/40">{friend.dept}</p>
              </div>
            </div>
          ))}
        </div>

        {friends.length === 0 && (
          <p className="mt-10 text-center text-[13.5px] text-ink/45">
            No name matches that search.
          </p>
        )}

        <div className="mt-14 rounded-2xl border border-border bg-white px-6 py-8 text-center">
          <p className="font-bengali text-[15px] leading-[1.95] text-ink/65">
            “তাদের অম্লান স্মৃতির প্রতি শ্রদ্ধা জানিয়ে আত্মার শান্তি কামনা করি।”
          </p>
          <p className="mt-3 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
            CU Batch 18 Family
          </p>
        </div>
      </section>
    </div>
  );
}