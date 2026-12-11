import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/pages/services-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => pageMeta(COPY.fr.services.metaTitle, COPY.fr.services.metaDescription),
  component: ServicesPage,
});
