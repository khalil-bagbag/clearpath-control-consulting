import type { ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import { PageLink, ServiceLink } from "@/components/locale-link";
import { CallToAction } from "@/components/page-intro";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";
import {
  getServices,
  serviceItems,
  type Service,
  type ServiceGroup,
  type ServiceItem,
} from "@/lib/site";

const TRIGGER =
  "gap-4 py-5 text-base hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>svg]:size-5 [&>svg]:text-copper";

function Badge({ n, active }: { n: number; active?: boolean }) {
  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-xs ${
        active ? "bg-copper text-copper-foreground" : "bg-paper-deep text-primary"
      }`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** Last level: each prestation opens to show its description. */
function ItemList({ items, open }: { items: ServiceItem[]; open: number | undefined }) {
  const value = open ? items[open - 1]?.title : undefined;
  return (
    <Accordion
      key={value ?? "none"}
      type="single"
      collapsible
      {...(value ? { defaultValue: value } : {})}
      className="rounded-lg border border-border bg-card"
    >
      {items.map((item, i) => (
        <AccordionItem
          key={item.title}
          value={item.title}
          className="border-border px-5 last:border-b-0 sm:px-7"
        >
          <AccordionTrigger className={TRIGGER}>
            <span className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <Badge n={i + 1} />
              <span className="font-display text-lg leading-snug sm:text-xl">{item.title}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 pl-[3.25rem] text-base leading-relaxed text-muted-foreground">
            {item.text}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** Middle level, only for a palier split into projets: each projet opens onto its prestations. */
function ProjectList({
  groups,
  open,
  count,
}: {
  groups: ServiceGroup[];
  open: number | undefined;
  count: (n: number) => string;
}) {
  const value = open ? (groups[open - 1]?.title ?? undefined) : undefined;
  return (
    <Accordion
      key={value ?? "none"}
      type="single"
      collapsible
      {...(value ? { defaultValue: value } : {})}
      className="grid gap-4"
    >
      {groups.map((group, i) => (
        <AccordionItem
          key={group.title}
          value={group.title ?? String(i)}
          className="rounded-lg border border-border bg-card px-5 transition-colors data-[state=open]:border-copper sm:px-7"
        >
          <AccordionTrigger className={TRIGGER}>
            <span className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <Badge n={i + 1} active />
              <span className="min-w-0">
                <span className="block font-display text-xl leading-snug sm:text-2xl">
                  {group.title}
                </span>
                <span className="mt-1 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {count(group.items.length)}
                </span>
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-7">
            <ul className="grid gap-4 md:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.title} className="rounded-md bg-secondary p-5">
                  <h3 className="font-display text-lg leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** `open` is the 1-based sub-category to show unfolded, as chosen in the header menu. */
export function ServiceDetailPage({
  service,
  open,
}: {
  service: Service;
  open: number | undefined;
}) {
  const locale = useLocale();
  const t = COPY[locale].detail;
  const services = getServices(locale);
  const index = services.findIndex((s) => s.code === service.code);
  const previous = services[index - 1];
  const next = services[index + 1];
  const hasProjects = service.groups.some((g) => g.title !== null);
  const count = serviceItems(service).length;

  return (
    <>
      <section className="ledger-lines border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <nav
            aria-label={t.breadcrumb}
            className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
          >
            <PageLink
              locale={locale}
              page="services"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {COPY[locale].nav.services}
            </PageLink>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span className="font-mono text-copper">{t.tier(service.code)}</span>
          </nav>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {service.summary}
          </p>
        </div>
      </section>

      <section id="detail" className="mx-auto max-w-4xl scroll-mt-20 px-5 py-14 sm:px-8 md:py-20">
        <p className="eyebrow">
          {hasProjects ? t.projectCount(service.groups.length, count) : t.count(count)}
        </p>
        <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
          {hasProjects ? t.chooseProject : t.chooseItem}
        </h2>
        <p className="mt-3 text-muted-foreground">{hasProjects ? t.projectHelp : t.itemHelp}</p>
        <div className="mt-10">
          {hasProjects ? (
            <ProjectList groups={service.groups} open={open} count={t.count} />
          ) : (
            <ItemList items={serviceItems(service)} open={open} />
          )}
        </div>
      </section>

      <nav
        aria-label={t.others}
        className="mx-auto grid max-w-6xl gap-4 px-5 pb-16 sm:px-8 md:grid-cols-2 md:pb-24"
      >
        {previous ? (
          <ServiceLink
            locale={locale}
            slug={previous.slug}
            className="group rounded-lg border border-border p-6 transition-colors hover:border-copper"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              {t.previous}
            </span>
            <span className="mt-3 block font-display text-xl leading-snug">{previous.title}</span>
          </ServiceLink>
        ) : (
          <span className="hidden md:block" />
        )}
        {next ? (
          <ServiceLink
            locale={locale}
            slug={next.slug}
            className="group rounded-lg border border-border p-6 transition-colors hover:border-copper md:text-right"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {t.next}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-3 block font-display text-xl leading-snug">{next.title}</span>
          </ServiceLink>
        ) : null}
      </nav>

      <CallToAction />
    </>
  );
}

const BUTTON =
  "mt-8 inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-medium text-primary-foreground";

export function ServiceNotFound() {
  const locale = useLocale();
  const t = COPY[locale].detail;
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl">{t.notFoundTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.notFoundText}</p>
      <PageLink locale={locale} page="services" className={BUTTON}>
        {t.seeServices}
      </PageLink>
    </section>
  );
}

export function ServiceError({ error }: ErrorComponentProps) {
  console.error(error);
  const locale = useLocale();
  const t = COPY[locale].detail;
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl">{t.errorTitle}</h1>
      <PageLink locale={locale} page="services" className={BUTTON}>
        {t.seeServices}
      </PageLink>
    </section>
  );
}
