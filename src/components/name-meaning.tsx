import { COPY } from "@/lib/copy";
import { useLocale } from "@/lib/i18n";
import { NAME_LETTERS, SLOGAN } from "@/lib/site";

/** What the four letters of ELVA stand for, with the slogan. */
export function NameMeaning() {
  const t = COPY[useLocale()].identity;
  return (
    <section className="border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground/60">
              {t.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl text-3xl leading-tight sm:text-4xl">{t.title}</h2>
            <p className="mt-3 max-w-lg text-primary-foreground/75">{t.lead}</p>
          </div>
          <p className="shrink-0 md:text-right">
            <span className="block font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground/60">
              {t.sloganLabel}
            </span>
            <span className="mt-2 block font-display text-2xl italic sm:text-3xl">{SLOGAN}</span>
          </p>
        </div>

        <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {NAME_LETTERS.map((entry, i) => (
            <div key={entry.letter} className="border-t border-primary-foreground/25 pt-5">
              <dt>
                <span
                  className="block font-display text-7xl leading-none text-copper-light"
                  aria-hidden="true"
                >
                  {entry.letter}
                </span>
                <span className="mt-4 block font-display text-2xl leading-snug">{entry.word}</span>
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                {t.texts[i]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
