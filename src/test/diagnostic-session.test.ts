import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";

import {
  diagnosticSessionOptions,
  emptyDiagnosticSession,
  type DiagnosticSession,
} from "@/lib/diagnostic-session";

describe("diagnostic navigation session", () => {
  it("keeps the entered need and completed classification available when pages unmount", () => {
    const client = new QueryClient();
    const options = diagnosticSessionOptions("fr");
    const session: DiagnosticSession = {
      company: "Atelier Dupont",
      email: "contact@atelier-dupont.fr",
      phoneCountry: "FR",
      phone: "06 12 34 56 78",
      description: "Nos écarts d'inventaire s'accumulent sur plusieurs sites.",
      result: {
        summary: "",
        firstStep: "",
        recommendations: [
          { code: "03", title: "Gestion des stocks et fiabilisation des inventaires", reason: "" },
        ],
      },
    };
    client.setQueryDefaults(options.queryKey, { gcTime: options.gcTime ?? 0 });
    client.setQueryData(options.queryKey, session);
    const restored = client.getQueryData<DiagnosticSession>(
      diagnosticSessionOptions("fr").queryKey,
    );
    expect(restored?.description).toBe(session.description);
    expect(restored?.company).toBe("Atelier Dupont");
    expect(restored?.phone).toBe("06 12 34 56 78");
    expect(restored?.result?.recommendations[0]?.code).toBe("03");
    expect(client.getQueryCache().find({ queryKey: options.queryKey })?.gcTime).toBe(Infinity);
    client.clear();
  });

  it("isolates languages and starts a new visit without a previous diagnostic", () => {
    const client = new QueryClient();
    client.setQueryData(diagnosticSessionOptions("fr").queryKey, {
      ...emptyDiagnosticSession(),
      description: "Besoin français",
    });
    expect(client.getQueryData(diagnosticSessionOptions("en").queryKey)).toBeUndefined();
    const newVisit = new QueryClient();
    expect(newVisit.getQueryData(diagnosticSessionOptions("fr").queryKey)).toBeUndefined();
    client.clear();
    newVisit.clear();
  });
});
