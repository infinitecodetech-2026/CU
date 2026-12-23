import { Link } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import { BrandMark, BrandWordmark } from "./Brand";
import { TrackLine } from "@/components/motifs/Motifs";

const LINKS = [
  { label: "About & History", to: "/history" },
  { label: "Executive Committee", to: "/committee" },
  { label: "Events & Registration", to: "/events" },
  { label: "Media Gallery", to: "/gallery" },
  { label: "Member Directory", to: "/directory" },
  { label: "Articles & Messages", to: "/articles" },
  { label: "In Memoriam", to: "/memoriam" },
];

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-olive-tint">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="h-12 w-12" />
              <BrandWordmark />
            </div>
            <p className="mt-5 max-w-sm font-bengali text-[15px] leading-relaxed text-ink/60">
              চট্টগ্রাম বিশ্ববিদ্যালয়ের ১৮তম ব্যাচের বন্ধুদের জন্য একটি ডিজিটাল আর্কাইভ — স্মৃতি, সতীর্থ
              ও সম্পর্কের ঠিকানা।
            </p>
            <p className="mt-3 font-heading text-[12px] font-semibold uppercase tracking-[0.22em] text-gold">
              EsO Mili Praner Ucchwase
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.18em] text-ink/45">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink/70 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[12px] font-bold uppercase tracking-[0.18em] text-ink/45">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>University of Chittagong, Chattogram 4331, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>contact@cu18th.org</span>
              </li>
            </ul>
          </div>
        </div>

        <TrackLine className="my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} CU 18th Batch. All rights reserved.</p>
          <p>Chittagong University · 18th Batch</p>
        </div>
      </div>
    </footer>
  );
}