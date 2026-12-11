import { queryOptions, useQuery } from "@tanstack/react-query";

import type { DiagnosticResult } from "./diagnostic-schema";
import type { Locale } from "./i18n";
import { DEFAULT_PHONE_COUNTRY } from "./phone";

export type DiagnosticSession = {
  company: string;
  email: string;
  phoneCountry: string;
  phone: string;
  description: string;
  result: DiagnosticResult | null;
};

export function emptyDiagnosticSession(): DiagnosticSession {
  return {
    company: "",
    email: "",
    phoneCountry: DEFAULT_PHONE_COUNTRY,
    phone: "",
    description: "",
    result: null,
  };
}

/** In-memory only: survives page navigation, never written to browser storage or a database. */
export function diagnosticSessionOptions(locale: Locale) {
  return queryOptions({
    queryKey: ["diagnostic-session", locale],
    queryFn: emptyDiagnosticSession,
    initialData: emptyDiagnosticSession,
    enabled: false,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function useDiagnosticSession(locale: Locale) {
  return useQuery(diagnosticSessionOptions(locale)).data;
}
