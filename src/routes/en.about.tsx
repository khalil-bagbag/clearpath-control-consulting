import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/about-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/en/about")({
  head: () => pageMeta(COPY.en.about.metaTitle, COPY.en.about.metaDescription),
  component: AboutPage,
});
