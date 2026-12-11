import { ArrowRight, Globe, Handshake, Network } from "lucide-react";

import { PageLink, ServiceLink } from "@/components/locale-link";
import { NameMeaning } from "@/components/name-meaning";
import { CallToAction } from "@/components/page-intro";
import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";
import { servicePhoto } from "@/lib/service-photos";
import { getServices } from "@/lib/site";

const INTRO_ICONS = [Globe, Network, Handshake];

export function HomePage() {
  const locale = useLocale();
  const t = COPY[locale].home;
  const services = getServices(locale);

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow inline-flex rounded-full bg-secondary px-4 py-1.5">
              {t.introEyebrow}
            </p>
            <h1 className="mt-6 text-4xl leading-[1.12] sm:text-5xl lg:text-[3.25rem]">
              {t.introTitle.map((part) =>
                part.accent ? (
                  <span key={part.text} className="text-copper">
                    {part.text}
                  </span>
                ) : (
                  part.text
                ),
              )}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {t.introLead}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground shadow-2xl shadow-primary/25 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 size-72 rounded-full bg-copper/50 blur-3xl"
            />
            <div className="relative">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-copper-light">
                {t.introPanel}
              </h2>
              <ul className="mt-6 divide-y divide-primary-foreground/15">
                {t.introPoints.map((point, i) => {
                  const Icon = INTRO_ICONS[i] ?? Globe;
                  return (
                    <li
                      key={point.title}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-5 first:pt-0 last:pb-0"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10 text-copper-light">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-lg leading-snug">{point.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/75">
                          {point.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <NameMeaning />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">{t.servicesEyebrow}</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight sm:text-4xl">{t.servicesTitle}</h2>
          </div>
          <PageLink
            locale={locale}
            page="services"
            className="inline-flex h-11 items-center gap-2 text-sm font-medium underline decoration-copper underline-offset-8"
          >
            {t.servicesLink} <ArrowRight className="size-4" />
          </PageLink>
        </div>

        <ul className="mt-12 grid border-t border-border md:grid-cols-2">
          {services.map((s, i) => {
            const photo = servicePhoto(s.code, locale);
            return (
              <li
                key={s.code}
                className={`border-b border-border py-8 ${
                  i === services.length - 1 && i % 2 === 0
                    ? "md:col-span-2"
                    : i % 2 === 0
                      ? "md:border-r md:pr-10"
                      : "md:pl-10"
                }`}
              >
                <ServiceLink locale={locale} slug={s.slug} className="group block">
                  <span className="block h-52 overflow-hidden rounded-md bg-paper-deep sm:h-60">
                    <img
                      src={photo.url}
                      alt={photo.alt}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                  </span>
                  <h3 className="mt-3 text-2xl decoration-copper underline-offset-4 group-hover:underline">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.summary}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-copper">
                    {t.discover}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </ServiceLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <p className="eyebrow">{t.diagEyebrow}</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight">{t.diagTitle}</h2>
          </div>
          <PageLink
            locale={locale}
            page="diagnostic"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-copper px-6 font-medium text-copper-foreground transition-opacity hover:opacity-90"
          >
            {t.diagButton} <ArrowRight className="size-4" />
          </PageLink>
        </div>
      </section>

      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="eyebrow">{t.methodEyebrow}</p>
          <h2 className="mt-4 max-w-xl text-3xl leading-tight sm:text-4xl">{t.methodTitle}</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-primary pt-5">
                <p className="font-mono text-xs text-muted-foreground">
                  {t.step} {i + 1}
                </p>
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
