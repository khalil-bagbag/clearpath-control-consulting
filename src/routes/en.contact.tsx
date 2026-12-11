import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/contact-page";
import { COPY } from "@/lib/copy";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/en/contact")({
  head: () => pageMeta(COPY.en.contact.metaTitle, COPY.en.contact.metaDescription),
  component: ContactPage,
});
