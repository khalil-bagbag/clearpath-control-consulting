import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CallToAction, PageIntro } from "@/components/page-intro";
import { SERVICES, serviceItems } from "@/lib/site";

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
          {SERVICES.map((s) => {
            const count = serviceItems(s).length;
            return (
              <li key={s.code}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group grid gap-5 rounded-lg border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-copper hover:shadow-[0_24px_48px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-10"
                >
                  <span className="flex size-14 items-center justify-center rounded-full bg-paper-deep font-mono text-sm text-primary transition-colors group-hover:bg-copper group-hover:text-copper-foreground">
                    {s.code}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-2xl leading-tight sm:text-3xl">
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-2xl leading-relaxed text-muted-foreground">
                      {s.summary}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 text-sm font-medium text-copper md:flex-col md:items-end md:gap-2">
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
