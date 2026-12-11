import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageLink } from "@/components/locale-link";
import { PageIntro } from "@/components/page-intro";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COPY } from "@/lib/copy";
import { DIAGNOSTIC_MAX, DIAGNOSTIC_MIN, diagnosticInputSchema } from "@/lib/diagnostic-schema";
import { getDiagnostic } from "@/lib/diagnostic.functions";
import { useLocale } from "@/lib/i18n";

export function DiagnosticPage() {
  const locale = useLocale();
  const t = COPY[locale].diagnostic;
  const run = useServerFn(getDiagnostic);
  const mutation = useMutation({ mutationFn: run });
  const [description, setDescription] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = diagnosticInputSchema.safeParse({ description, locale });
    if (!parsed.success) {
      setInputError(
        description.trim().length < DIAGNOSTIC_MIN
          ? t.tooShort(DIAGNOSTIC_MIN)
          : t.tooLong(DIAGNOSTIC_MAX),
      );
      return;
    }
    setInputError(null);
    mutation.mutate({ data: parsed.data });
  }

  const outcome = mutation.data;
  const errorMessage = mutation.isError ? t.failure : outcome && !outcome.ok ? outcome.error : null;
  const primary = outcome?.ok ? outcome.result.recommendations[0] : undefined;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <form onSubmit={onSubmit} noValidate className="h-fit space-y-5">
          <div className="space-y-2">
            <Label htmlFor="description">{t.label}</Label>
            <Textarea
              id="description"
              rows={8}
              maxLength={DIAGNOSTIC_MAX}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.placeholder}
              className="bg-card text-base"
              aria-invalid={Boolean(inputError)}
              aria-describedby="description-help"
            />
            <div
              id="description-help"
              className="flex justify-between gap-4 font-mono text-xs text-muted-foreground"
            >
              <span>{t.notStored}</span>
              <span className="shrink-0 tabular-nums">
                {description.length} / {DIAGNOSTIC_MAX}
              </span>
            </div>
            {inputError ? <p className="text-sm text-destructive">{inputError}</p> : null}
          </div>

          <div>
            <p className="text-sm text-muted-foreground">{t.examplesLabel}</p>
            <ul className="mt-2 space-y-2">
              {t.examples.map((example) => (
                <li key={example}>
                  <button
                    type="button"
                    onClick={() => {
                      setDescription(example);
                      setInputError(null);
                    }}
                    className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-left text-sm leading-snug transition-colors hover:bg-secondary"
                  >
                    {example}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" /> {t.pending}
              </>
            ) : (
              t.submit
            )}
          </button>
        </form>

        <div aria-live="polite" className="min-w-0">
          {mutation.isPending ? (
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
              <p className="eyebrow">{t.pendingEyebrow}</p>
              <p className="mt-4 text-muted-foreground">{t.pendingText}</p>
            </div>
          ) : errorMessage ? (
            <div
              role="alert"
              className="rounded-lg border border-destructive/40 bg-card p-6 sm:p-8"
            >
              <p className="text-destructive">{errorMessage}</p>
            </div>
          ) : outcome?.ok ? (
            <article className="overflow-hidden rounded-lg border border-border bg-card">
              {primary ? (
                <div className="border-b border-border bg-primary p-6 text-primary-foreground sm:p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper-light">
                    {t.primaryEyebrow}
                  </p>
                  <p className="mt-3 text-lg font-medium leading-relaxed sm:text-xl">
                    {t.primaryStatement(primary.code, primary.title)}
                  </p>
                </div>
              ) : null}
              <div className="border-b border-border p-6 sm:p-8">
                <p className="eyebrow">{t.issue}</p>
                <p className="mt-4 font-display text-xl leading-snug sm:text-2xl">
                  {outcome.result.summary}
                </p>
              </div>
              <ol>
                {outcome.result.recommendations.map((rec) => (
                  <li
                    key={rec.code}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-border p-6 sm:p-8"
                  >
                    <span className="pt-1 font-mono text-sm text-copper">{rec.code}</span>
                    <div>
                      <h2 className="text-xl">{rec.title}</h2>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{rec.reason}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="bg-paper-deep p-6 sm:p-8">
                <p className="eyebrow">{t.firstStep}</p>
                <p className="mt-3 leading-relaxed">{outcome.result.firstStep}</p>
                <p className="mt-5 border-l-2 border-copper pl-4 text-sm leading-relaxed text-muted-foreground">
                  {t.refinementNote}
                </p>
                <PageLink
                  locale={locale}
                  page="contact"
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-copper px-5 text-sm font-medium text-copper-foreground transition-opacity hover:opacity-90"
                >
                  {t.talk} <ArrowRight className="size-4" />
                </PageLink>
              </div>
              <p className="px-6 py-4 font-mono text-xs text-muted-foreground sm:px-8">
                {t.aiNote}
              </p>
            </article>
          ) : (
            <div className="rounded-lg border border-dashed border-border p-6 sm:p-8">
              <p className="eyebrow">{t.emptyEyebrow}</p>
              <p className="mt-4 text-muted-foreground">{t.emptyText}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
