import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageIntro } from "@/components/page-intro";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DIAGNOSTIC_MAX, diagnosticInputSchema } from "@/lib/diagnostic-schema";
import { getDiagnostic } from "@/lib/diagnostic.functions";

const TITLE = "Diagnostic — Quelles prestations Elva pour vos enjeux ?";
const DESCRIPTION =
  "Décrivez vos enjeux de contrôle de gestion en quelques lignes et recevez les prestations Elva les plus adaptées à votre situation.";

export const Route = createFileRoute("/diagnostic")({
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
  component: DiagnosticPage,
});

const EXAMPLES = [
  "Notre chiffre d'affaires progresse mais la trésorerie se tend et je ne sais pas quels produits sont vraiment rentables.",
  "Nous n'avons pas de budget formalisé et je découvre les écarts seulement à la clôture annuelle.",
  "Je passe trop de temps à assembler des tableaux Excel avant chaque comité de direction.",
];

function DiagnosticPage() {
  const run = useServerFn(getDiagnostic);
  const mutation = useMutation({ mutationFn: run });
  const [description, setDescription] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = diagnosticInputSchema.safeParse({ description });
    if (!parsed.success) {
      setInputError(parsed.error.issues[0]?.message ?? "Description invalide.");
      return;
    }
    setInputError(null);
    mutation.mutate({ data: parsed.data });
  }

  const outcome = mutation.data;
  const errorMessage = mutation.isError
    ? "L'analyse n'a pas abouti. Merci de réessayer dans un instant."
    : outcome && !outcome.ok
      ? outcome.error
      : null;

  return (
    <>
      <PageIntro
        eyebrow="Diagnostic"
        title="Décrivez vos enjeux, nous vous orientons."
        lead="Quelques lignes sur votre situation suffisent. Une intelligence artificielle les analyse et vous indique les prestations Elva les plus adaptées."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <form onSubmit={onSubmit} noValidate className="h-fit space-y-5">
          <div className="space-y-2">
            <Label htmlFor="description">Votre situation</Label>
            <Textarea
              id="description"
              rows={8}
              maxLength={DIAGNOSTIC_MAX}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Activité, taille de l'entreprise, ce qui vous manque pour piloter…"
              className="bg-card text-base"
              aria-invalid={Boolean(inputError)}
              aria-describedby="description-help"
            />
            <div
              id="description-help"
              className="flex justify-between gap-4 font-mono text-xs text-muted-foreground"
            >
              <span>Rien n'est enregistré sur ce site.</span>
              <span className="shrink-0 tabular-nums">
                {description.length} / {DIAGNOSTIC_MAX}
              </span>
            </div>
            {inputError ? <p className="text-sm text-destructive">{inputError}</p> : null}
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Par exemple :</p>
            <ul className="mt-2 space-y-2">
              {EXAMPLES.map((example) => (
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
                <Loader2 className="size-4 animate-spin" /> Analyse en cours…
              </>
            ) : (
              "Obtenir mes recommandations"
            )}
          </button>
        </form>

        <div aria-live="polite" className="min-w-0">
          {mutation.isPending ? (
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
              <p className="eyebrow">Analyse en cours</p>
              <p className="mt-4 text-muted-foreground">
                Nous lisons votre description. Cela prend généralement quelques secondes.
              </p>
            </div>
          ) : errorMessage ? (
            <div role="alert" className="rounded-lg border border-destructive/40 bg-card p-6 sm:p-8">
              <p className="text-destructive">{errorMessage}</p>
            </div>
          ) : outcome?.ok ? (
            <article className="rounded-lg border border-border bg-card">
              <div className="border-b border-border p-6 sm:p-8">
                <p className="eyebrow">Votre enjeu</p>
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
                <p className="eyebrow">Premier pas</p>
                <p className="mt-3 leading-relaxed">{outcome.result.firstStep}</p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-copper px-5 text-sm font-medium text-copper-foreground transition-opacity hover:opacity-90"
                >
                  En parler avec Elva <ArrowRight className="size-4" />
                </Link>
              </div>
              <p className="px-6 py-4 font-mono text-xs text-muted-foreground sm:px-8">
                Recommandation générée par une IA, à confirmer lors d'un échange avec le cabinet.
              </p>
            </article>
          ) : (
            <div className="ledger-lines rounded-lg border border-dashed border-border p-6 sm:p-8">
              <p className="eyebrow">Vos recommandations</p>
              <p className="mt-4 text-muted-foreground">
                Elles apparaîtront ici : un résumé de votre enjeu, les prestations conseillées et un
                premier pas concret.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
