export default function PageHeader({ eyebrow, title, bengali, description }) {
  return (
    <section className="border-b border-border bg-olive-tint">
      <div className="shell py-12 sm:py-16">
        {eyebrow && (
          <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-heading text-[30px] font-extrabold leading-tight tracking-tight text-olive-deep sm:text-[40px]">
          {title}
        </h1>
        {bengali && (
          <p className="mt-2 font-bengali text-[17px] leading-snug text-ink/60">{bengali}</p>
        )}
        {description && (
          <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-ink/60">{description}</p>
        )}
      </div>
    </section>
  );
}