import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";
import { PageLink } from "./locale-link";

export function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
      </div>
    </section>
  );
}

export function CallToAction() {
  const locale = useLocale();
  const t = COPY[locale].cta;
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between md:py-20">
        <div>
          <h2 className="max-w-xl text-3xl leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-4 max-w-lg text-primary-foreground/75">{t.text}</p>
        </div>
        <PageLink
          locale={locale}
          page="contact"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-copper px-6 font-medium text-copper-foreground transition-opacity hover:opacity-90"
        >
          {t.button}
        </PageLink>
      </div>
    </section>
  );
}
