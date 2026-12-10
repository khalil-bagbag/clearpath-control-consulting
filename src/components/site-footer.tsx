import { Link } from "@tanstack/react-router";

import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONES, NAV_ITEMS, SITE_NAME } from "@/lib/site";
import { LogoMark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-8" />
            <span className="font-display text-lg">{SITE_NAME}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-foreground/70">
            Conseil en contrôle de gestion pour les dirigeants de PME et d'ETI qui veulent piloter
            avec des chiffres clairs.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-foreground/50">Plan</p>
          <ul className="mt-4 space-y-1 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex h-9 items-center hover:text-copper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-foreground/50">
            Coordonnées
          </p>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/80">
            <li>{CONTACT_ADDRESS}</li>
            {CONTACT_PHONES.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="font-mono hover:text-copper">
                  {phone.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:text-copper">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/15">
        <p className="mx-auto max-w-6xl px-5 py-5 font-mono text-xs text-ink-foreground/50 sm:px-8">
          © {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}
