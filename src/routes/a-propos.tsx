import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/about-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/a-propos")({
  head: () => pageMeta(COPY.fr.about.metaTitle, COPY.fr.about.metaDescription),
  component: AboutPage,
});
