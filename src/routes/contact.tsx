import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/contact-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta(COPY.fr.contact.metaTitle, COPY.fr.contact.metaDescription),
  component: ContactPage,
});
