import { z } from "zod";

import { SERVICES } from "./site";

export const DIAGNOSTIC_MIN = 30;
export const DIAGNOSTIC_MAX = 2000;

export const diagnosticInputSchema = z.object({
  description: z
    .string()
    .trim()
    .min(DIAGNOSTIC_MIN, `Décrivez votre situation en au moins ${DIAGNOSTIC_MIN} caractères.`)
    .max(DIAGNOSTIC_MAX, `Limitez votre description à ${DIAGNOSTIC_MAX} caractères.`),
});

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
 * really offers are kept, each at most once, in the model's order.
 */
export function parseDiagnostic(raw: string): DiagnosticResult | null {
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
    const service = SERVICES.find((s) => s.code === item.code);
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
