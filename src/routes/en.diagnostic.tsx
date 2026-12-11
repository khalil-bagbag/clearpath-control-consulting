import { createFileRoute } from "@tanstack/react-router";

import { DiagnosticPage } from "@/components/pages/diagnostic-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/en/diagnostic")({
  head: () => pageMeta(COPY.en.diagnostic.metaTitle, COPY.en.diagnostic.metaDescription),
  component: DiagnosticPage,
});
