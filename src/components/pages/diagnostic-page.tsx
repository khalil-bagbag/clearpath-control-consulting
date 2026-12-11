import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageLink } from "@/components/locale-link";
import { PageIntro } from "@/components/page-intro";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COPY } from "@/lib/copy";
import {
  DIAGNOSTIC_MAX,
  DIAGNOSTIC_MIN,
  DIAGNOSTIC_PHONE_REQUIRED,
  diagnosticEmailSchema,
  diagnosticInputSchema,
} from "@/lib/diagnostic-schema";
import { getDiagnostic } from "@/lib/diagnostic.functions";
import {
  diagnosticSessionOptions,
  useDiagnosticSession,
  emptyDiagnosticSession,
  type DiagnosticSession,
} from "@/lib/diagnostic-session";
import { useLocale } from "@/lib/i18n";
import { formatInternationalPhone, phoneCountryOptions } from "@/lib/phone";
import { getServices } from "@/lib/site";

type FieldErrors = Partial<Record<"company" | "email" | "phone" | "description", string>>;

export function DiagnosticPage() {
  const locale = useLocale();
  const t = COPY[locale].diagnostic;
  const services = getServices(locale);
  const queryClient = useQueryClient();
  const session = useDiagnosticSession(locale);
  const sessionKey = diagnosticSessionOptions(locale).queryKey;
  const run = useServerFn(getDiagnostic);
  const mutation = useMutation({
    mutationFn: run,
    onSuccess: (outcome) => {
      if (outcome.ok) {
        queryClient.setQueryData<DiagnosticSession>(sessionKey, (previous) => ({
          ...(previous ?? emptyDiagnosticSession()),
          result: outcome.result,
        }));
      }
    },
  });
  const { company, email, phoneCountry, phone, description } = session;
  const countries = phoneCountryOptions(locale);
  const [errors, setErrors] = useState<FieldErrors>({});
  function update(patch: Partial<DiagnosticSession>) {
    queryClient.setQueryData<DiagnosticSession>(sessionKey, (previous) => ({
      ...(previous ?? emptyDiagnosticSession()),
      ...patch,
    }));
  }
  function setDescription(value: string) {
    update({ description: value });
  }
  const inputError = errors.description ?? null;
  const hydrated = useHydrated();
  const [touched, setTouched] = useState<{ email?: true; phone?: true }>({});
  const emailOk = diagnosticEmailSchema.safeParse(email.trim()).success;
  const phoneFormatted = formatInternationalPhone(phoneCountry, phone);
  const emailError =
    errors.email ?? (touched.email && email.trim() !== "" && !emailOk ? t.emailError : undefined);
  const phoneError =
    errors.phone ??
    (touched.phone && phone.trim() !== "" && !phoneFormatted ? t.phoneError : undefined);
  const required = (
    <span className="text-destructive" title={t.requiredMark}>
      {" "}
      <span aria-hidden="true">*</span>
      <span className="sr-only">({t.requiredMark})</span>
    </span>
  );
  const valid = (text: string) => (
    <p className="flex items-center gap-1.5 text-sm font-medium text-copper">
      <Check className="size-4 shrink-0" aria-hidden="true" />
      {text}
    </p>
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = diagnosticInputSchema.safeParse({
      company,
      email,
      phoneCountry,
      phone,
      description,
      locale,
    });
    if (!parsed.success) {
      const failed = new Set(parsed.error.issues.map((issue) => issue.path[0]));
      const next: FieldErrors = {};
      if (failed.has("company")) next.company = t.companyError;
      if (failed.has("email")) next.email = t.emailError;
      if (failed.has("phone") || failed.has("phoneCountry")) next.phone = t.phoneError;
      if (failed.has("description")) {
        next.description =
          description.trim().length < DIAGNOSTIC_MIN
            ? t.tooShort(DIAGNOSTIC_MIN)
            : t.tooLong(DIAGNOSTIC_MAX);
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const outcome =
    mutation.data ?? (session.result ? { ok: true as const, result: session.result } : undefined);
  const errorMessage = mutation.isError ? t.failure : outcome && !outcome.ok ? outcome.error : null;
  const recommendations = outcome?.ok ? outcome.result.recommendations : [];
  const matchedCodes = new Set(recommendations.map((item) => item.code));

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <form method="post" onSubmit={onSubmit} noValidate className="h-fit space-y-5">
          <p className="text-sm text-muted-foreground">
            <span className="text-destructive" aria-hidden="true">
              *
            </span>{" "}
            {t.requiredLegend}
          </p>
          <div className="space-y-2">
            <Label htmlFor="company">
              {t.companyLabel}
              {required}
            </Label>
            <Input
              id="company"
              name="organization"
              autoComplete="organization"
              maxLength={120}
              value={company}
              required
              onChange={(e) => {
                update({ company: e.target.value });
                setErrors(({ company: _c, ...rest }) => rest);
              }}
              className="h-11 bg-card"
              aria-invalid={Boolean(errors.company)}
            />
            {errors.company ? <p className="text-sm text-destructive">{errors.company}</p> : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">
              {t.emailLabel}
              {required}
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={255}
              value={email}
              required
              onChange={(e) => {
                update({ email: e.target.value });
                setErrors(({ email: _e, ...rest }) => rest);
              }}
              onBlur={() => setTouched((previous) => ({ ...previous, email: true }))}
              className="h-11 bg-card"
              aria-invalid={Boolean(emailError)}
              aria-describedby="email-status"
            />
            <div id="email-status" aria-live="polite">
              {emailError ? (
                <p className="text-sm text-destructive">{emailError}</p>
              ) : emailOk ? (
                valid(t.emailValid)
              ) : null}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">
              {t.phoneLabel}
              {DIAGNOSTIC_PHONE_REQUIRED ? (
                required
              ) : (
                <span className="font-normal text-muted-foreground"> ({t.optional})</span>
              )}
            </Label>
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
              <select
                aria-label={t.phoneCountryLabel}
                name="country"
                autoComplete="country"
                value={phoneCountry}
                onChange={(e) => {
                  update({ phoneCountry: e.target.value });
                  setErrors(({ phone: _p, ...rest }) => rest);
                }}
                className="h-11 w-full min-w-0 rounded-md border border-input bg-card px-2 text-base shadow-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring md:text-sm"
              >
                {countries.map((option) => (
                  <option key={option.country} value={option.country}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Input
                id="phone"
                name="tel"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                maxLength={30}
                value={phone}
                required={DIAGNOSTIC_PHONE_REQUIRED}
                onChange={(e) => {
                  update({ phone: e.target.value });
                  setErrors(({ phone: _p, ...rest }) => rest);
                }}
                onBlur={() => setTouched((previous) => ({ ...previous, phone: true }))}
                className="h-11 bg-card"
                aria-invalid={Boolean(phoneError)}
                aria-describedby="phone-status"
              />
            </div>
            <div id="phone-status" aria-live="polite">
              {phoneError ? (
                <p className="text-sm text-destructive">{phoneError}</p>
              ) : phoneFormatted ? (
                valid(t.phoneValid(phoneFormatted))
              ) : null}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">
              {t.label}
              {required}
            </Label>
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
                      setErrors((previous) => {
                        const { description: _cleared, ...rest } = previous;
                        return rest;
                      });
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
            disabled={!hydrated || mutation.isPending}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" /> {t.pending}
              </>
            ) : (
              <>
                {t.submit} <ArrowRight className="size-4" />
              </>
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
          ) : outcome?.ok && recommendations.length > 0 ? (
            <article className="overflow-hidden rounded-lg border border-border bg-card">
              <div className="border-b border-border bg-primary p-6 text-primary-foreground sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper-light">
                  {t.primaryEyebrow}
                </p>
                <p className="mt-3 text-lg font-medium leading-relaxed sm:text-xl">
                  {t.primaryStatement(recommendations)}
                </p>
              </div>
              <div className="border-b border-border p-6 sm:p-8">
                <p className="eyebrow">{t.pillarsLabel}</p>
                <ol className="mt-4 space-y-2">
                  {services.map((service) => {
                    const isMatched = matchedCodes.has(service.code);
                    return (
                      <li
                        key={service.code}
                        aria-current={isMatched ? "true" : undefined}
                        className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                          isMatched
                            ? "border-copper bg-copper/8 font-medium text-foreground"
                            : "border-border bg-background text-muted-foreground"
                        }`}
                      >
                        <span
                          className={`flex size-7 shrink-0 items-center justify-center rounded font-mono text-xs font-semibold ${
                            isMatched
                              ? "bg-copper text-copper-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {service.code}
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{service.title}</span>
                        {isMatched ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-copper px-2.5 py-0.5 text-xs font-medium text-copper-foreground">
                            <Check className="size-3.5" aria-hidden="true" />
                            {t.matchedBadge}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="p-6 sm:p-8">
                <p className="border-l-2 border-copper pl-4 text-base leading-relaxed text-foreground">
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
              <p className="border-t border-border bg-paper-deep px-6 py-4 font-mono text-xs text-muted-foreground sm:px-8">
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
