import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONES } from "@/lib/site";

const TITLE = "Contact — Elva";
const DESCRIPTION =
  "Les coordonnées du cabinet Elva, conseil en contrôle de gestion : adresse, téléphone et e-mail.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const DETAILS = [
  {
    icon: Mail,
    label: "E-mail",
    items: [{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` as string | null }],
  },
  {
    icon: Phone,
    label: "Téléphone",
    items: CONTACT_PHONES.map((p) => ({ label: p.label, href: p.href as string | null })),
  },
  { icon: MapPin, label: "Adresse", items: [{ label: CONTACT_ADDRESS, href: null }] },
];

function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Parlons de votre situation."
        lead="Un appel ou un e-mail suffit pour convenir d'un premier échange."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <dl className="grid gap-10 md:grid-cols-3 md:gap-8">
          {DETAILS.map(({ icon: Icon, label, items }) => (
            <div key={label} className="border-t-2 border-primary pt-6">
              <Icon className="size-6 text-copper" aria-hidden="true" />
              <dt className="eyebrow mt-5">{label}</dt>
              {items.map((item) => (
                <dd
                  key={item.label}
                  className="mt-3 font-display text-xl leading-snug break-all sm:text-2xl"
                >
                  {item.href ? (
                    <a href={item.href} className="underline decoration-copper underline-offset-4">
                      {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
