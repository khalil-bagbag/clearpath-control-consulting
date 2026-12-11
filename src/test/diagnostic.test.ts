import { describe, expect, it } from "vitest";

import { diagnosticInputSchema, parseDiagnostic } from "@/lib/diagnostic-schema";

const output = (recommendations: { code: string; reason: string }[]) =>
  JSON.stringify({ summary: "Résumé.", recommendations, first_step: "Faire le point." });

describe("parseDiagnostic", () => {
  it.each(["fr", "en"] as const)(
    "preserves all five matching pillars in %s without truncation",
    (locale) => {
      const result = parseDiagnostic(
        output([
          { code: "01", reason: "" },
          { code: "02", reason: "" },
          { code: "03", reason: "" },
          { code: "04", reason: "" },
          { code: "05", reason: "" },
        ]),
        locale,
      );
      expect(result?.recommendations.map((item) => item.code)).toEqual([
        "01",
        "02",
        "03",
        "04",
        "05",
      ]);
    },
  );

  it("keeps a targeted need classified in a single pillar", () => {
    const result = parseDiagnostic(output([{ code: "02", reason: "" }]), "fr");
    expect(result?.recommendations.map((item) => item.code)).toEqual(["02"]);
  });

  it("keeps only services Elva offers, once each, in order", () => {
    const raw = output([
      { code: "03", reason: "Stocks." },
      { code: "99", reason: "Inconnue." },
      { code: "03", reason: "Doublon." },
      { code: "05", reason: "Usine." },
    ]);
    const result = parseDiagnostic(raw, "fr");
    expect(result?.recommendations.map((r) => r.code)).toEqual(["03", "05"]);
    expect(result?.recommendations[0]?.title).toBe(
      "Gestion des stocks et fiabilisation des inventaires",
    );
    expect(parseDiagnostic(raw, "en")?.recommendations[0]?.title).toBe(
      "Inventory Management & Stock Accuracy",
    );
  });

  it("rejects output with no known service or invalid JSON", () => {
    expect(parseDiagnostic(output([{ code: "99", reason: "x" }]), "fr")).toBeNull();
    expect(parseDiagnostic("pas du json", "fr")).toBeNull();
  });
});

describe("diagnosticInputSchema", () => {
  const who = {
    company: "Atelier Dupont",
    email: "contact@atelier-dupont.fr",
    phoneCountry: "FR",
    phone: "06 12 34 56 78",
  };
  const need = { description: "a".repeat(40), locale: "fr" as const };

  it("refuses descriptions that are too short or too long", () => {
    expect(
      diagnosticInputSchema.safeParse({ ...who, description: "Trop court", locale: "fr" }).success,
    ).toBe(false);
    expect(
      diagnosticInputSchema.safeParse({ ...who, description: "a".repeat(2001), locale: "fr" })
        .success,
    ).toBe(false);
    expect(diagnosticInputSchema.safeParse({ ...who, ...need, locale: "en" }).success).toBe(true);
  });

  it("requires the company name, the e-mail and the phone number", () => {
    expect(diagnosticInputSchema.safeParse({ ...who, ...need, company: " " }).success).toBe(false);
    expect(diagnosticInputSchema.safeParse({ ...who, ...need, email: "contact@" }).success).toBe(
      false,
    );
    expect(diagnosticInputSchema.safeParse({ ...who, ...need, phone: "" }).success).toBe(false);
  });

  it("accepts phone numbers of any country and refuses one that does not fit its country", () => {
    const numbers: [string, string][] = [
      ["FR", "07 53 43 20 10"],
      ["TN", "54 740 664"],
      ["US", "212 555 0123"],
      ["JP", "090-1234-5678"],
      ["BR", "11 91234-5678"],
    ];
    for (const [phoneCountry, phone] of numbers) {
      expect(
        diagnosticInputSchema.safeParse({ ...who, ...need, phoneCountry, phone }).success,
      ).toBe(true);
    }
    expect(
      diagnosticInputSchema.safeParse({ ...who, ...need, phoneCountry: "TN", phone: "123" })
        .success,
    ).toBe(false);
    expect(diagnosticInputSchema.safeParse({ ...who, ...need, phoneCountry: "XX" }).success).toBe(
      false,
    );
  });
});
