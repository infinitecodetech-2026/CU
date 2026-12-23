export function BrandMark({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="CU Batch 18 emblem">
      <rect x="1" y="1" width="46" height="46" rx="13" fill="#4E6929" />
      <path
        d="M15.5 33.5V19.5c0-1.4 1.1-2.5 2.5-2.5h12c1.4 0 2.5 1.1 2.5 2.5v14"
        fill="none"
        stroke="#FAFBF9"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M17.5 17.2 24 11.5l6.5 5.7"
        fill="none"
        stroke="#FAFBF9"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="18.6" y="20.4" width="4.4" height="4.6" rx="1" fill="#FAFBF9" opacity="0.85" />
      <rect x="25" y="20.4" width="4.4" height="4.6" rx="1" fill="#FAFBF9" opacity="0.85" />
      <circle cx="24" cy="29.2" r="2.6" fill="none" stroke="#C8921E" strokeWidth="2.1" />
      <path d="M13.5 33.6h21" stroke="#FAFBF9" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M11 38h26M11 41.4h26" stroke="#C8921E" strokeWidth="1.9" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

export function BrandWordmark({ className = "" }) {
  return (
    <span className={`leading-tight ${className}`}>
      <span className="block font-heading text-[15px] font-extrabold tracking-[0.18em] text-olive">
        CU BATCH 18
      </span>
      <span className="block font-bengali text-[11px] text-ink/55">চট্টগ্রাম বিশ্ববিদ্যালয়</span>
    </span>
  );
}