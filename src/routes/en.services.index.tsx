import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/pages/services-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/en/services/")({
  head: () => pageMeta(COPY.en.services.metaTitle, COPY.en.services.metaDescription),
  component: ServicesPage,
});
