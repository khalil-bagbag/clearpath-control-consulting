import { queryOptions, useQuery } from "@tanstack/react-query";

import type { DiagnosticResult } from "./diagnostic-schema";
import type { Locale } from "./i18n";

export type DiagnosticSession = {
  description: string;
  result: DiagnosticResult | null;
};

/** In-memory only: survives page navigation, never written to browser storage or a database. */
export function diagnosticSessionOptions(locale: Locale) {
  return queryOptions({
    queryKey: ["diagnostic-session", locale],
    queryFn: (): DiagnosticSession => ({ description: "", result: null }),
    initialData: (): DiagnosticSession => ({ description: "", result: null }),
    enabled: false,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function useDiagnosticSession(locale: Locale) {
  return useQuery(diagnosticSessionOptions(locale)).data;
}
