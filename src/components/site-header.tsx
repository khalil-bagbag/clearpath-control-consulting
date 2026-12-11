import { useRouterState } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { COPY } from "@/lib/copy";
import { LOCALES, LOCALE_NAMES, PAGE_KEYS, parsePath, useLocale, type Locale } from "@/lib/i18n";
import { SITE_NAME, getServices, subEntries, translateSlug } from "@/lib/site";
import { PageLink, ServiceLink } from "./locale-link";
import { LogoMark } from "./logo";

const LINK_CLASS = "text-sm text-muted-foreground transition-colors hover:text-foreground";
const ACTIVE_CLASS = "text-foreground underline decoration-copper underline-offset-8";
const SUB_LINK =
  "block rounded-md px-3 py-2.5 text-sm leading-snug transition-colors hover:bg-secondary";

/** FR / EN switch that stays on the same page. */
function LanguageSwitch({ onNavigate }: { onNavigate: () => void }) {
  const here = useRouterState({ select: (s) => parsePath(s.location.pathname) });
  const t = COPY[here.locale];

  return (
    <div
      role="group"
      aria-label={t.header.language}
      className="flex shrink-0 items-center rounded-md border border-border p-0.5 font-mono text-xs"
    >
      {LOCALES.map((target) => {
        const current = target === here.locale;
        const shared = {
          locale: target,
          hrefLang: target,
          onClick: onNavigate,
          "aria-label": LOCALE_NAMES[target],
          "aria-current": current ? ("page" as const) : undefined,
          className: `inline-flex h-10 min-w-10 items-center justify-center rounded-sm px-2 uppercase transition-colors md:h-8 md:min-w-9 ${
            current
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`,
        };
        const slug =
          here.page === "service" ? translateSlug(here.slug, here.locale, target) : undefined;
        return slug ? (
          <ServiceLink key={target} slug={slug} {...shared}>
            {target}
          </ServiceLink>
        ) : (
          <PageLink
            key={target}
            page={here.page === "service" ? "services" : here.page}
            {...shared}
          >
            {target}
          </PageLink>
        );
      })}
    </div>
  );
}

/** Desktop: click opens the paliers; pointing at one shows its sub-categories beside it. */
function ServicesMenu({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const services = getServices(locale);
  const [open, setOpen] = useState(false);
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const active = services.find((s) => s.code === activeCode);
  const sub = active ? subEntries(active) : null;
  // Third level: the prestations of the projet being pointed at.
  const group =
    active && sub?.hasProjects && activeGroup !== null ? active.groups[activeGroup] : null;
  const pick = (code: string) => {
    if (code !== activeCode) setActiveGroup(null);
    setActiveCode(code);
  };
  const close = () => {
    setOpen(false);
    setActiveCode(null);
    setActiveGroup(null);
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref}>
      <button
        type="button"
        className={`inline-flex h-10 items-center gap-1 ${LINK_CLASS}`}
        aria-expanded={open}
        aria-controls="menu-services"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {t.nav.services}
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div
          id="menu-services"
          className="absolute right-5 top-full z-50 mt-2 flex items-stretch rounded-lg border border-border bg-card shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--ink)_45%,transparent)] sm:right-8"
        >
          <div className="w-60 shrink-0 p-2 lg:w-72">
            <ol>
              {services.map((s, i) => (
                <li key={s.code} onMouseEnter={() => pick(s.code)} onFocus={() => pick(s.code)}>
                  <ServiceLink
                    locale={locale}
                    slug={s.slug}
                    onClick={close}
                    className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-md px-3 py-3 text-sm leading-snug transition-colors hover:bg-secondary ${
                      s.code === activeCode ? "bg-secondary" : ""
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-xs text-copper">{i + 1}</span>
                    <span>{s.title}</span>
                    <ChevronRight
                      className="mt-0.5 size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </ServiceLink>
                </li>
              ))}
            </ol>
            <PageLink
              locale={locale}
              page="services"
              onClick={close}
              className="mt-1 block border-t border-border px-3 py-3 text-sm font-medium text-copper"
            >
              {t.header.allServices}
            </PageLink>
          </div>

          {active && sub ? (
            <div
              id="menu-services-sub"
              className="w-60 shrink-0 border-l border-border p-2 lg:w-72"
            >
              <p className="px-3 pb-1 pt-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                {sub.hasProjects ? t.header.projects : t.header.items}
              </p>
              <ul>
                {sub.titles.map((title, i) => (
                  <li
                    key={title}
                    {...(sub.hasProjects
                      ? { onMouseEnter: () => setActiveGroup(i), onFocus: () => setActiveGroup(i) }
                      : {})}
                  >
                    <ServiceLink
                      locale={locale}
                      slug={active.slug}
                      item={i + 1}
                      onClick={close}
                      className={`${SUB_LINK} ${
                        sub.hasProjects
                          ? `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 ${i === activeGroup ? "bg-secondary" : ""}`
                          : ""
                      }`}
                    >
                      <span>{title}</span>
                      {sub.hasProjects ? (
                        <ChevronRight
                          className="mt-0.5 size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                      ) : null}
                    </ServiceLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {active && group && activeGroup !== null ? (
            <div
              id="menu-services-items"
              className="w-60 shrink-0 border-l border-border p-2 lg:w-72"
            >
              <p className="px-3 pb-1 pt-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                {t.header.items}
              </p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title}>
                    <ServiceLink
                      locale={locale}
                      slug={active.slug}
                      item={activeGroup + 1}
                      onClick={close}
                      className={SUB_LINK}
                    >
                      {item.title}
                    </ServiceLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** Phone: paliers unfold under Services, and each palier unfolds its sub-categories on tap. */
function MobileServices({ locale, onNavigate }: { locale: Locale; onNavigate: () => void }) {
  const t = COPY[locale];
  const services = getServices(locale);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [expandedGroup, setExpandedGroup] = useState<number | null>(null);

  return (
    <li className="border-b border-border">
      <button
        type="button"
        className="flex h-12 w-full items-center justify-between font-display text-lg"
        aria-expanded={open}
        aria-controls="menu-mobile-services"
        onClick={() => setOpen((v) => !v)}
      >
        {t.nav.services}
        <ChevronDown className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <ol id="menu-mobile-services" className="pb-3">
          {services.map((s, i) => {
            const isOpen = expanded === s.code;
            const sub = subEntries(s);
            return (
              <li key={s.code} className="border-t border-border/60 first:border-t-0">
                <button
                  type="button"
                  className="grid min-h-12 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2.5 text-left text-sm leading-snug"
                  aria-expanded={isOpen}
                  aria-label={t.header.showSub(s.title)}
                  onClick={() => {
                    setExpanded(isOpen ? null : s.code);
                    setExpandedGroup(null);
                  }}
                >
                  <span className="font-mono text-xs text-copper">{i + 1}</span>
                  <span className={isOpen ? "font-medium text-copper" : ""}>{s.title}</span>
                  <ChevronDown
                    className={`size-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <ul className="mb-3 ml-5 border-l-2 border-copper/40 pl-4">
                    {sub.titles.map((title, j) =>
                      sub.hasProjects ? (
                        <li key={title}>
                          <button
                            type="button"
                            className="grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 text-left text-sm leading-snug"
                            aria-expanded={expandedGroup === j}
                            aria-label={t.header.showSub(title)}
                            onClick={() => setExpandedGroup(expandedGroup === j ? null : j)}
                          >
                            <span
                              className={
                                expandedGroup === j ? "font-medium" : "text-muted-foreground"
                              }
                            >
                              {title}
                            </span>
                            <ChevronDown
                              className={`size-4 text-muted-foreground transition-transform ${expandedGroup === j ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>
                          {expandedGroup === j ? (
                            <ul className="mb-2 ml-1 border-l border-border pl-4">
                              {(s.groups[j]?.items ?? []).map((item) => (
                                <li key={item.title}>
                                  <ServiceLink
                                    locale={locale}
                                    slug={s.slug}
                                    item={j + 1}
                                    onClick={onNavigate}
                                    className="flex min-h-11 items-center py-2 text-sm leading-snug text-muted-foreground"
                                  >
                                    {item.title}
                                  </ServiceLink>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      ) : (
                        <li key={title}>
                          <ServiceLink
                            locale={locale}
                            slug={s.slug}
                            item={j + 1}
                            onClick={onNavigate}
                            className="flex min-h-11 items-center py-2 text-sm leading-snug text-muted-foreground"
                          >
                            {title}
                          </ServiceLink>
                        </li>
                      ),
                    )}
                    <li>
                      <ServiceLink
                        locale={locale}
                        slug={s.slug}
                        onClick={onNavigate}
                        className="flex min-h-11 items-center text-sm font-medium text-copper"
                      >
                        {t.header.seeAll}
                      </ServiceLink>
                    </li>
                  </ul>
                ) : null}
              </li>
            );
          })}
          <li className="border-t border-border/60">
            <PageLink
              locale={locale}
              page="services"
              onClick={onNavigate}
              className="flex min-h-11 items-center text-sm font-medium text-copper"
            >
              {t.header.allServices}
            </PageLink>
          </li>
        </ol>
      ) : null}
    </li>
  );
}

export function SiteHeader() {
  const locale = useLocale();
  const t = COPY[locale];
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <PageLink
          locale={locale}
          page="home"
          className="flex min-w-0 items-center gap-3"
          onClick={close}
        >
          <LogoMark className="size-8 shrink-0" />
          <span className="truncate font-display text-lg tracking-tight">{SITE_NAME}</span>
        </PageLink>

        <div className="flex shrink-0 items-center gap-3 md:gap-5 lg:gap-8">
          <nav className="hidden items-center gap-5 md:flex lg:gap-8" aria-label={t.header.mainNav}>
            {PAGE_KEYS.filter((page) => page !== "contact").map((page) =>
              page === "services" ? (
                <ServicesMenu key={page} locale={locale} />
              ) : (
                <PageLink
                  key={page}
                  locale={locale}
                  page={page}
                  className={LINK_CLASS}
                  activeClassName={ACTIVE_CLASS}
                >
                  {t.nav[page]}
                </PageLink>
              ),
            )}
            <PageLink
              locale={locale}
              page="contact"
              className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t.header.contactCta}
            </PageLink>
          </nav>

          <LanguageSwitch onNavigate={close} />

          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background md:hidden"
          aria-label={t.header.mobileNav}
        >
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {PAGE_KEYS.map((page) =>
              page === "services" ? (
                <MobileServices key={page} locale={locale} onNavigate={close} />
              ) : (
                <li key={page} className="border-b border-border last:border-b-0">
                  <PageLink
                    locale={locale}
                    page={page}
                    className="flex h-12 items-center font-display text-lg"
                    activeClassName="text-copper"
                    onClick={close}
                  >
                    {t.nav[page]}
                  </PageLink>
                </li>
              ),
            )}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
