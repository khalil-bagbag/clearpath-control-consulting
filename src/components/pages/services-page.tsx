import { ArrowRight } from "lucide-react";

import { ServiceLink } from "@/components/locale-link";
import { CallToAction, PageIntro } from "@/components/page-intro";
import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";
import { servicePhoto } from "@/lib/service-photos";
import { getServices, serviceItems } from "@/lib/site";

export function ServicesPage() {
  const locale = useLocale();
  const t = COPY[locale].services;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
        <ul className="grid gap-5">
          {getServices(locale).map((s, i) => {
            const photo = servicePhoto(s.code, locale);
            return (
              <li key={s.code}>
                <ServiceLink
                  locale={locale}
                  slug={s.slug}
                  className="group grid gap-5 overflow-hidden rounded-lg border border-border bg-card transition-all motion-safe:hover:-translate-y-0.5 hover:border-copper hover:shadow-[0_24px_48px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:grid-cols-[240px_minmax(0,1fr)_auto] md:items-center md:gap-8"
                >
                  <span className="block h-48 overflow-hidden bg-paper-deep md:h-full md:min-h-60">
                    <img
                      src={photo.url}
                      alt={photo.alt}
                      width={1536}
                      height={1024}
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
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
                      {t.count(serviceItems(s).length)}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      {t.discover}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </ServiceLink>
              </li>
            );
          })}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
