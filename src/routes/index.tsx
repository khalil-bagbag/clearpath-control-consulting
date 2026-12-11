import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CallToAction } from "@/components/page-intro";
import { SERVICES, STEPS } from "@/lib/site";
import { servicePhoto } from "@/lib/service-photos";

const TITLE = "Elva — Conseil en contrôle de gestion pour PME et ETI";
const DESCRIPTION =
  "Performance financière, contrôle de gestion social, stocks, projets industriels et excellence opérationnelle : nous aidons les dirigeants de PME et d'ETI à piloter avec des chiffres clairs.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <section className="ledger-lines border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <div className="max-w-4xl">
            <p className="eyebrow">Conseil en contrôle de gestion</p>
            <h1 className="mt-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              Des chiffres clairs pour <em className="text-copper">décider</em> juste.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Nous aidons les dirigeants de PME et d'ETI à comprendre où se crée leur marge, à tenir
              leur budget et à anticiper plutôt que constater.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Nos services</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight sm:text-4xl">
              Cinq domaines pour reprendre la main sur vos chiffres.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex h-11 items-center gap-2 text-sm font-medium underline decoration-copper underline-offset-8"
          >
            Le détail de chaque service <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="mt-12 grid border-t border-border md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <li
              key={s.code}
              className={`border-b border-border py-8 ${
                i === SERVICES.length - 1 && i % 2 === 0
                  ? "md:col-span-2"
                  : i % 2 === 0
                    ? "md:border-r md:pr-10"
                    : "md:pl-10"
              }`}
            >
              <Link to="/services/$slug" params={{ slug: s.slug }} className="group block">
                <span className="block h-52 overflow-hidden rounded-md bg-paper-deep sm:h-60">
                  <img src={servicePhoto(s.code)?.url} alt={servicePhoto(s.code)?.alt ?? ""} width={1536} height={1024} loading="lazy" className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                </span>
                <h3 className="mt-3 text-2xl decoration-copper underline-offset-4 group-hover:underline">
                  {s.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.summary}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-copper">
                  Découvrir
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <p className="eyebrow">Diagnostic en ligne</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight">
              Décrivez vos enjeux, découvrez les prestations qui vous correspondent.
            </h2>
          </div>
          <Link
            to="/diagnostic"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-copper px-6 font-medium text-copper-foreground transition-opacity hover:opacity-90"
          >
            Faire le diagnostic <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="eyebrow">Notre méthode</p>
          <h2 className="mt-4 max-w-xl text-3xl leading-tight sm:text-4xl">
            Du diagnostic au suivi mensuel, en quatre temps.
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t-2 border-primary pt-5">
                <p className="font-mono text-xs text-muted-foreground">Étape {i + 1}</p>
                <h3 className="mt-2 text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
