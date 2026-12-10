export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="12" className="fill-primary" />
      <path d="M14 46h36" className="stroke-primary-foreground" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M18 38l10-10 8 6 12-16"
        fill="none"
        className="stroke-copper"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
