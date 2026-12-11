import { SITE_NAME } from "@/lib/site";

/** The EXIVAL Consulting logo: EXIVAL in drawn letters in the surrounding text colour, with the V and the CONSULTING line beneath in the accent blue (lighter on dark backgrounds). */
export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  const accentStroke = onDark ? "stroke-copper-light" : "stroke-copper";
  const accentFill = onDark ? "fill-copper-light" : "fill-copper";
  return (
    <svg
      viewBox="0 0 189 72"
      className={className}
      role="img"
      aria-label={SITE_NAME}
      fill="none"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M27 5H7v38h20M7 24h16" className="stroke-current" />
      <path d="M38 5l24 38M62 5L38 43" className="stroke-current" />
      <path d="M74 5v38" className="stroke-current" />
      <path d="M86 5l14 38 14-38" className={accentStroke} />
      <path d="M123 43l14-38 14 38M128.5 29h17" className="stroke-current" />
      <path d="M162 5v38h20" className="stroke-current" />
      <text
        x="4.5"
        y="68"
        textLength="180"
        lengthAdjust="spacing"
        fontSize="17"
        strokeWidth="0"
        className={`${accentFill} font-sans font-semibold`}
      >
        CONSULTING
      </text>
    </svg>
  );
}
