export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 font-heading text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/60">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}