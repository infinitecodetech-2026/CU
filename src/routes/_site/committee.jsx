import { createFileRoute } from "@tanstack/react-router";
import { Droplet } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionHeading from "@/components/site/SectionHeading";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/data/seed";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/_site/committee")({
  head: () => ({
    meta: [
      { title: "Executive Committee — CU Batch 18" },
      {
        name: "description",
        content:
          "Executive Committee 2023–24 of CU Batch 18 and the leadership timeline from 2013 to 2022.",
      },
    ],
  }),
  component: CommitteePage,
});

function CommitteePage() {
  const { data } = useData();
  const tiers = data.committee.tiers;

  return (
    <div>
      <PageHeader
        eyebrow="Committee & Leadership"
        title="Executive Committee 2023–24"
        bengali="যাঁরা ব্যাচ-১৮ পরিবারকে একসাথে ধরে রেখেছেন"
        description="Four office bearers, two secretaries and five executive members carry the batch forward — following a decade of leadership."
      />

      <section className="shell py-14">
        <div className="relative overflow-hidden rounded-2xl border border-border">
          <Image
            src={IMAGES.committee}
            alt="CU Batch 18 executive committee"
            className="h-[240px] w-full sm:h-[320px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14210c]/85 via-[#14210c]/45 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-lg flex-col justify-end p-7 sm:p-10">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-gold-soft">
              Term {data.committee.term}
            </p>
            <h2 className="mt-2 font-bengali text-[24px] font-bold leading-snug text-white sm:text-[28px]">
              নির্বাহী কমিটি ২০২৩–২৪
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">
              Elected by the batch, working for the batch — reunions, directory, welfare and the
              archive.
            </p>
          </div>
        </div>

        {tiers.map((tier, tierIndex) => (
          <div key={tier.id} className="mt-14">
            <SectionHeading
              eyebrow={`Tier ${tierIndex + 1}`}
              title={tier.title}
              description={tier.caption}
            />
            <div
              className={`mt-6 grid gap-4 ${
                tier.id === "officers"
                  ? "sm:grid-cols-2 lg:grid-cols-4"
                  : tier.id === "secretaries"
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {tier.members.map((member) => (
                <article
                  key={member.id}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-32px_rgba(44,61,22,0.5)]"
                >
                  <span className="absolute inset-x-0 top-0 h-[3px] bg-gold/70" />
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-olive-soft font-bengali text-[17px] font-bold text-olive">
                      {member.name.slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bengali text-[16px] font-bold leading-snug text-ink">
                        {member.name}
                      </h3>
                      <p className="mt-1 font-bengali text-[12.5px] leading-snug text-olive">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  {member.note && (
                    <p className="mt-3 font-bengali text-[12px] leading-relaxed text-ink/55">
                      {member.note}
                    </p>
                  )}
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-olive-tint px-2.5 py-1 font-heading text-[11px] font-semibold text-ink/60">
                    <Droplet className="h-3 w-3 text-gold" /> {member.blood}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="shell pb-6">
        <div className="rounded-[1.75rem] border border-border bg-card p-7 sm:p-10">
          <SectionHeading
            eyebrow="2013 – 2022"
            title="Leadership Timeline"
            description="The presidents, treasurers and general secretaries who led the batch in earlier terms."
          />

          <ol className="mt-8 space-y-0">
            {data.history.map((term, index) => (
              <li key={term.id} className="relative flex gap-5 pb-8 last:pb-0">
                <div className="relative flex flex-col items-center">
                  <span className="mt-1 inline-flex h-3 w-3 shrink-0 rounded-full border-2 border-olive bg-white" />
                  {index !== data.history.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-heading text-[15px] font-extrabold tracking-tight text-olive">
                    {term.term}
                  </p>
                  <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
                    <p className="font-bengali text-[13.5px] text-ink/70">
                      <span className="text-ink/40">সভাপতি: </span>
                      {term.president}
                    </p>
                    <p className="font-bengali text-[13.5px] text-ink/70">
                      <span className="text-ink/40">অর্থ-সম্পাদক: </span>
                      {term.treasurer}
                    </p>
                    <p className="font-bengali text-[13.5px] text-ink/70">
                      <span className="text-ink/40">সাধারণ সম্পাদক: </span>
                      {term.secretary}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}