import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";
import { NAME_LETTERS, SLOGAN } from "@/lib/site";

/** What the five pillars of EXIVAL stand for, read top to bottom, with the slogan. `heading` is h1 where the section opens the page. */
export function NameMeaning({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  const t = COPY[useLocale()].identity;
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t.eyebrow}</p>
          <Heading className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            {t.title}
          </Heading>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{t.lead}</p>
          <p className="mt-8 border-l-4 border-copper pl-5">
            <span className="eyebrow block">{t.sloganLabel}</span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
              {SLOGAN}
            </span>
          </p>
        </div>

        <dl className="grid gap-3">
          {NAME_LETTERS.map((entry, i) => (
            <div
              key={entry.letter}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md sm:gap-6 sm:p-5"
            >
              <span
                aria-hidden="true"
                className={`flex size-16 shrink-0 items-center justify-center rounded-lg font-semibold sm:size-20 ${
                  entry.letter.length > 1
                    ? "text-2xl tracking-tight sm:text-3xl"
                    : "text-4xl sm:text-5xl"
                } ${
                  entry.letter === "V"
                    ? "bg-copper text-copper-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                {entry.letter}
              </span>
              <div className="min-w-0">
                <dt className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                  {entry.word}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t.texts[i]}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
