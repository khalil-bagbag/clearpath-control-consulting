import { describe, expect, it } from "vitest";

import { diagnosticInputSchema, parseDiagnostic } from "@/lib/diagnostic-schema";

const output = (recommendations: { code: string; reason: string }[]) =>
  JSON.stringify({ summary: "Résumé.", recommendations, first_step: "Faire le point." });

describe("parseDiagnostic", () => {
  it("keeps only services Elva offers, once each, in order", () => {
    const result = parseDiagnostic(
      output([
        { code: "03", reason: "Stocks." },
        { code: "99", reason: "Inconnue." },
        { code: "03", reason: "Doublon." },
        { code: "05", reason: "Usine." },
      ]),
    );
    expect(result?.recommendations.map((r) => r.code)).toEqual(["03", "05"]);
    expect(result?.recommendations[0]?.title).toBe("Gestion des stocks et fiabilisation des inventaires");
  });

  it("rejects output with no known service or invalid JSON", () => {
    expect(parseDiagnostic(output([{ code: "99", reason: "x" }]))).toBeNull();
    expect(parseDiagnostic("pas du json")).toBeNull();
  });
});

describe("diagnosticInputSchema", () => {
  it("refuses descriptions that are too short or too long", () => {
    expect(diagnosticInputSchema.safeParse({ description: "Trop court" }).success).toBe(false);
    expect(diagnosticInputSchema.safeParse({ description: "a".repeat(2001) }).success).toBe(false);
    expect(diagnosticInputSchema.safeParse({ description: "a".repeat(40) }).success).toBe(true);
  });
});
