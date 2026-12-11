import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { NAV_ITEMS, SERVICES, SITE_NAME } from "@/lib/site";
import { LogoMark } from "./logo";

const LINK_CLASS = "text-sm text-muted-foreground transition-colors hover:text-foreground";
const ACTIVE_CLASS = "text-foreground underline decoration-copper underline-offset-8";

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className={`inline-flex h-10 items-center gap-1 ${LINK_CLASS}`}
        aria-expanded={open}
        aria-controls="menu-services"
        onClick={() => setOpen((v) => !v)}
      >
        Services
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div
          id="menu-services"
          className="absolute left-1/2 top-full mt-3 w-[26rem] -translate-x-1/2 rounded-lg border border-border bg-card p-2 shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--ink)_45%,transparent)]"
        >
          <ol>
            {SERVICES.map((s, i) => (
              <li key={s.code}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="flex items-start gap-3 rounded-md px-3 py-3 text-sm leading-snug transition-colors hover:bg-secondary"
                  activeProps={{ className: "bg-secondary" }}
                  onClick={() => setOpen(false)}
                >
                  <span className="mt-0.5 font-mono text-xs text-copper">{i + 1}</span>
                  <span>{s.title}</span>
                </Link>
              </li>
            ))}
          </ol>
          <Link
            to="/services"
            className="mt-1 block border-t border-border px-3 py-3 text-sm font-medium text-copper"
            onClick={() => setOpen(false)}
          >
            Voir tous les services
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const close = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={close}>
          <LogoMark className="size-8 shrink-0" />
          <span className="truncate font-display text-lg tracking-tight">{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {NAV_ITEMS.filter((item) => item.to !== "/contact").map((item) =>
            item.to === "/services" ? (
              <ServicesMenu key={item.to} />
            ) : (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className={LINK_CLASS}
                activeProps={{ className: ACTIVE_CLASS }}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            to="/contact"
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Nous contacter
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background md:hidden"
          aria-label="Navigation mobile"
        >
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {NAV_ITEMS.map((item) =>
              item.to === "/services" ? (
                <li key={item.to} className="border-b border-border">
                  <button
                    type="button"
                    className="flex h-12 w-full items-center justify-between font-display text-lg"
                    aria-expanded={servicesOpen}
                    aria-controls="menu-mobile-services"
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {item.label}
                    <ChevronDown
                      className={`size-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {servicesOpen ? (
                    <ol id="menu-mobile-services" className="pb-3">
                      {SERVICES.map((s, i) => (
                        <li key={s.code}>
                          <Link
                            to="/services/$slug"
                            params={{ slug: s.slug }}
                            className="flex min-h-11 items-start gap-3 py-2.5 text-sm leading-snug"
                            activeProps={{ className: "text-copper" }}
                            onClick={close}
                          >
                            <span className="mt-0.5 font-mono text-xs text-copper">{i + 1}</span>
                            <span className="min-w-0">{s.title}</span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          to="/services"
                          className="flex min-h-11 items-center text-sm font-medium text-copper"
                          onClick={close}
                        >
                          Voir tous les services
                        </Link>
                      </li>
                    </ol>
                  ) : null}
                </li>
              ) : (
                <li key={item.to} className="border-b border-border last:border-b-0">
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    className="flex h-12 items-center font-display text-lg"
                    activeProps={{ className: "text-copper" }}
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
