import { SITE_NAME } from "@/lib/site";

/** The ELVA Consulting logo: ELVA in drawn letters in the surrounding text colour, with the V and the CONSULTING line beneath in the accent blue (lighter on dark backgrounds). */
export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  const accentStroke = onDark ? "stroke-copper-light" : "stroke-copper";
  const accentFill = onDark ? "fill-copper-light" : "fill-copper";
  return (
    <svg
      viewBox="0 0 150 72"
      className={className}
      role="img"
      aria-label={SITE_NAME}
      fill="none"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M27 5H7v38h20M7 24h16" className="stroke-current" />
      <path d="M43 5v38h20" className="stroke-current" />
      <path d="M72 5l15 38 15-38" className={accentStroke} />
      <path d="M113 43l15-38 15 38M119 29h18" className="stroke-current" />
      <text
        x="4.5"
        y="68"
        textLength="141"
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
