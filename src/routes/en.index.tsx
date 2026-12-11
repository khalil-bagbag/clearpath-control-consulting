import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/home-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/en/")({
  head: () => pageMeta(COPY.en.home.metaTitle, COPY.en.home.metaDescription),
  component: HomePage,
});
