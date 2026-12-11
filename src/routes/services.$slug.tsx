import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import { CallToAction } from "@/components/page-intro";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SERVICES, serviceItems, type ServiceGroup, type ServiceItem } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Services — Elva" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.service.title} — Elva`;
    const description = loaderData.service.summary;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServiceDetailPage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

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
function ItemList({ items }: { items: ServiceItem[] }) {
  return (
    <Accordion type="single" collapsible className="rounded-lg border border-border bg-card">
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
function ProjectList({ groups }: { groups: ServiceGroup[] }) {
  return (
    <Accordion type="single" collapsible className="grid gap-4">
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
                  {group.items.length} prestations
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

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const index = SERVICES.findIndex((s) => s.slug === service.slug);
  const previous = SERVICES[index - 1];
  const next = SERVICES[index + 1];
  const hasProjects = service.groups.some((g) => g.title !== null);
  const count = serviceItems(service).length;

  return (
    <>
      <section className="ledger-lines border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <nav
            aria-label="Fil d'Ariane"
            className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
          >
            <Link
              to="/services"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              Services
            </Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span className="font-mono text-copper">Palier {service.code}</span>
          </nav>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {service.summary}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
        <p className="eyebrow">
          {hasProjects
            ? `${service.groups.length} projets · ${count} prestations`
            : `${count} prestations`}
        </p>
        <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
          {hasProjects ? "Choisissez un projet." : "Choisissez un sujet."}
        </h2>
        <p className="mt-3 text-muted-foreground">
          {hasProjects
            ? "Ouvrez un projet pour voir les prestations qu'il regroupe."
            : "Ouvrez une prestation pour voir ce que nous faisons, concrètement."}
        </p>
        <div className="mt-10">
          {hasProjects ? (
            <ProjectList groups={service.groups} />
          ) : (
            <ItemList items={serviceItems(service)} />
          )}
        </div>
      </section>

      <nav
        aria-label="Autres paliers"
        className="mx-auto grid max-w-6xl gap-4 px-5 pb-16 sm:px-8 md:grid-cols-2 md:pb-24"
      >
        {previous ? (
          <Link
            to="/services/$slug"
            params={{ slug: previous.slug }}
            className="group rounded-lg border border-border p-6 transition-colors hover:border-copper"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Palier précédent
            </span>
            <span className="mt-3 block font-display text-xl leading-snug">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden md:block" />
        )}
        {next ? (
          <Link
            to="/services/$slug"
            params={{ slug: next.slug }}
            className="group rounded-lg border border-border p-6 transition-colors hover:border-copper md:text-right"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Palier suivant
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-3 block font-display text-xl leading-snug">{next.title}</span>
          </Link>
        ) : null}
      </nav>

      <CallToAction />
    </>
  );
}

function ServiceNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl">Ce service n'existe pas.</h1>
      <p className="mt-4 text-muted-foreground">Retrouvez tous nos domaines d'intervention.</p>
      <Link
        to="/services"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-medium text-primary-foreground"
      >
        Voir nos services
      </Link>
    </section>
  );
}

function ServiceError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-4xl">Cette page n'a pas pu s'afficher.</h1>
      <Link
        to="/services"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-medium text-primary-foreground"
      >
        Voir nos services
      </Link>
    </section>
  );
}
