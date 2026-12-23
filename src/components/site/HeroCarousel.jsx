import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useData } from "@/lib/store";

export default function HeroCarousel() {
  const { data } = useData();
  const banners = data.banners;
  const count = banners.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count < 2) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), 6500);
    return () => clearInterval(timer);
  }, [count]);

  if (!count) return null;

  const active = index % count;
  const slide = banners[active];
  const go = (direction) => setIndex((current) => (current + direction + count) % count);

  return (
    <section className="shell pt-6">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-olive/15 bg-olive-deep shadow-[0_24px_60px_-40px_rgba(44,61,22,0.7)]">
        <div className="relative h-[520px] sm:h-[560px] lg:h-[620px]">
          {banners.map((banner, bannerIndex) => (
            <div
              key={banner.id}
              aria-hidden={bannerIndex !== active}
              className={`absolute inset-0 transition-opacity duration-700 ${
                bannerIndex === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={banner.image}
                alt={banner.title}
                className="absolute inset-0 h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#14210c]/90 via-[#14210c]/60 to-[#14210c]/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14210c]/75 via-transparent to-transparent" />
            </div>
          ))}

          <div className="relative z-10 flex h-full flex-col justify-end p-7 pb-20 sm:p-12 sm:pb-20 lg:max-w-3xl">
            <div key={slide.id} className="animate-fade-up">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-heading text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {slide.eyebrow}
              </p>
              <h1 className="mt-5 font-heading text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[46px] lg:text-[54px]">
                {slide.title}
              </h1>
              <p className="mt-3 font-bengali text-[20px] leading-snug text-gold-soft sm:text-[24px]">
                {slide.subtitle}
              </p>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
                {slide.description}
              </p>
              <Link
                to={slide.ctaTo}
                className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-gold px-6 font-heading text-[13.5px] font-bold text-olive-deep shadow-lg shadow-black/20 transition hover:bg-gold-dark hover:text-white"
              >
                {slide.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="absolute bottom-6 left-7 z-10 flex items-center gap-2 sm:left-12">
            {banners.map((banner, bannerIndex) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => setIndex(bannerIndex)}
                aria-label={`Go to slide ${bannerIndex + 1}`}
                aria-current={bannerIndex === active}
                className={`h-1.5 rounded-full transition-all ${
                  bannerIndex === active ? "w-8 bg-gold" : "w-3 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
            <span className="ml-2 font-heading text-[11px] font-semibold tracking-[0.16em] text-white/60">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          </div>

          <div className="absolute bottom-5 right-6 z-10 flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}