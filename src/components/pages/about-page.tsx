import { NameMeaning } from "@/components/name-meaning";
import { CallToAction } from "@/components/page-intro";
import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";

export function AboutPage() {
  const t = COPY[useLocale()].about;
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{t.title}</h1>
          <div className="mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>{t.lead}</p>
            {t.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <NameMeaning />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.4fr] md:py-24">
        <div>
          <p className="eyebrow">{t.approachEyebrow}</p>
          <h2 className="mt-4 text-3xl leading-tight">{t.approachTitle}</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="eyebrow">{t.principlesEyebrow}</p>
          <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {t.principles.map((p) => (
              <div key={p.title} className="border-t-2 border-primary pt-5">
                <dt className="font-display text-2xl">{p.title}</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
