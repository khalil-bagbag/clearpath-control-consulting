import { createFileRoute } from "@tanstack/react-router";

import { DiagnosticPage } from "@/components/pages/diagnostic-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/diagnostic")({
  head: () => pageMeta(COPY.fr.diagnostic.metaTitle, COPY.fr.diagnostic.metaDescription),
  component: DiagnosticPage,
});
