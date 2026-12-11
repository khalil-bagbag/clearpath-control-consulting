import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CallToAction, PageIntro } from "@/components/page-intro";
import { SERVICES, serviceItems } from "@/lib/site";
import { servicePhoto } from "@/lib/service-photos";

const TITLE = "Services de contrôle de gestion — Elva";
const DESCRIPTION =
  "Performance financière, contrôle de gestion social, stocks et inventaires, projets et industrialisation, excellence opérationnelle : le détail de nos interventions.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Ce que nous faisons, concrètement."
        lead="Cinq domaines d'intervention. Choisissez celui qui vous concerne pour découvrir, pas à pas, ce que nous pouvons faire pour vous."
      />
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
        <ul className="grid gap-5">
          {SERVICES.map((s, i) => {
            const count = serviceItems(s).length;
            const photo = servicePhoto(s.code);
            return (
              <li key={s.code}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group grid gap-5 overflow-hidden rounded-lg border border-border bg-card transition-all motion-safe:hover:-translate-y-0.5 hover:border-copper hover:shadow-[0_24px_48px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:grid-cols-[240px_minmax(0,1fr)_auto] md:items-center md:gap-8"
                >
                  <span className="block h-48 overflow-hidden bg-paper-deep md:h-full md:min-h-60">
                    <img src={photo?.url} alt={photo?.alt ?? ""} width={1536} height={1024} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  </span>
                  <span className="min-w-0 px-6 md:px-0 md:py-8">
                    <span className="block font-display text-2xl leading-tight sm:text-3xl">
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-2xl leading-relaxed text-muted-foreground">
                      {s.summary}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 px-6 pb-6 text-sm font-medium text-copper md:flex-col md:items-end md:gap-2 md:py-8 md:pl-0 md:pr-8">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {count} prestations
                    </span>
                    <span className="inline-flex items-center gap-2">
                      Découvrir
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
