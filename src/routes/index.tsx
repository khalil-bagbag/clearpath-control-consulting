import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/home-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageMeta(COPY.fr.home.metaTitle, COPY.fr.home.metaDescription),
  component: HomePage,
});
