export function TrackLine({ className = "" }) {
  return (
    <div className={`relative flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-border" />
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
        <span className="h-1 w-8 rounded-full bg-olive/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export function MonumentMotif({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 270"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M120 12l5 34-5 30-5-30z" />
      <path d="M120 76c-4 26-8 60-14 84" />
      <path d="M120 76c4 26 8 60 14 84" />
      <path d="M106 160c-12 26-32 52-56 66" />
      <path d="M134 160c12 26 32 52 56 66" />
      <path d="M110 168c-10 22-24 44-42 58" />
      <path d="M130 168c10 22 24 44 42 58" />
      <path d="M22 226l98 20 98-20-98-22z" />
      <path d="M40 234l80 15 80-15" />
      <path d="M104 196h32v30h-32z" />
      <path d="M112 226v-24h16v24" />
    </svg>
  );
}

export function GateFrame({ className = "" }) {
  return (
    <svg
      viewBox="0 0 320 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M24 110V36h272v74" />
      <path d="M24 36h272" />
      <path d="M24 48h272" opacity="0.55" />
      <path d="M62 110V60h30v50" />
      <path d="M228 110V60h30v50" />
      <circle cx="243" cy="30" r="7" />
      <path d="M24 110h272" opacity="0.35" />
    </svg>
  );
}

export function TrainGlyph({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="5" y="4" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.5 8h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12.5" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 20l1.5-3M17 20l-1.5-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 21h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}