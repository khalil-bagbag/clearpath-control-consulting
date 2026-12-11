import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CallToAction, PageIntro } from "@/components/page-intro";
import { SERVICES } from "@/lib/site";

const TITLE = "Services de contrôle de gestion — Elva";
const DESCRIPTION =
  "Performance financière, contrôle de gestion social, stocks et inventaires, projets et industrialisation, excellence opérationnelle : le détail de nos interventions.";

export const Route = createFileRoute("/services")({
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
        lead="Chaque mission part de vos données et de vos questions. Voici les cinq domaines dans lesquels nous intervenons le plus souvent."
      />
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        {SERVICES.map((s) => (
          <article
            key={s.code}
            className="grid gap-6 border-b border-border py-12 last:border-b-0 md:grid-cols-[auto_1.2fr_1fr] md:gap-12 md:py-16"
          >
            <p className="font-mono text-sm text-copper md:pt-2">{s.code}</p>
            <div>
              <h2 className="text-3xl leading-tight">{s.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{s.summary}</p>
            </div>
            <ul className="space-y-3 md:pt-2">
              {s.points.map((p) => (
                <li key={p} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                  <Check className="mt-0.5 size-4 text-copper" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <CallToAction />
    </>
  );
}
