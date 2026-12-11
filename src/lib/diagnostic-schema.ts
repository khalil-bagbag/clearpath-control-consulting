import { z } from "zod";

import { LOCALES, type Locale } from "./i18n";
import { isPhoneCountry, toInternationalPhone } from "./phone";
import { getServices } from "./site";

export const DIAGNOSTIC_MIN = 30;
export const DIAGNOSTIC_MAX = 2000;

/** Who is asking: company, e-mail and phone number are all required (the owner's choice). */
export const DIAGNOSTIC_PHONE_REQUIRED = true;

export const diagnosticEmailSchema = z.email().max(255);

export const diagnosticInputSchema = z
  .object({
    company: z.string().trim().min(2).max(120),
    email: diagnosticEmailSchema,
    phoneCountry: z.string().refine(isPhoneCountry),
    phone: z.string().trim().max(30),
    description: z.string().trim().min(DIAGNOSTIC_MIN).max(DIAGNOSTIC_MAX),
    locale: z.enum(LOCALES),
  })
  .refine(
    (d) =>
      d.phone === ""
        ? !DIAGNOSTIC_PHONE_REQUIRED
        : toInternationalPhone(d.phoneCountry, d.phone) !== null,
    { path: ["phone"] },
  );

const modelOutputSchema = z.object({
  summary: z.string(),
  recommendations: z.array(z.object({ code: z.string(), reason: z.string() })),
  first_step: z.string(),
});

export type DiagnosticRecommendation = {
  code: string;
  title: string;
  reason: string;
};

export type DiagnosticResult = {
  summary: string;
  recommendations: DiagnosticRecommendation[];
  firstStep: string;
};

/**
 * Turns the model's raw JSON text into what the page shows. Only services Elva
 * really offers are kept, each at most once, in the model's order, titled in the page's language.
 */
export function parseDiagnostic(raw: string, locale: Locale): DiagnosticResult | null {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }
  const parsed = modelOutputSchema.safeParse(json);
  if (!parsed.success) return null;

  const seen = new Set<string>();
  const recommendations: DiagnosticRecommendation[] = [];
  for (const item of parsed.data.recommendations) {
    const service = getServices(locale).find((s) => s.code === item.code);
    if (!service || seen.has(service.code)) continue;
    seen.add(service.code);
    recommendations.push({ code: service.code, title: service.title, reason: item.reason.trim() });
  }
  if (recommendations.length === 0) return null;

  return {
    summary: parsed.data.summary.trim(),
    recommendations,
    firstStep: parsed.data.first_step.trim(),
  };
}
