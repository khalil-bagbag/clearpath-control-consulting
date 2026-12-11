import { ArrowLeft, Mail, Phone } from "lucide-react";

import { PageLink } from "@/components/locale-link";
import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { COPY } from "@/lib/copy";
import { useDiagnosticSession } from "@/lib/diagnostic-session";
import { useLocale } from "@/lib/i18n";
import { CONTACT_EMAIL, CONTACT_PHONES } from "@/lib/site";

export function ContactPage() {
  const locale = useLocale();
  const copy = COPY[locale];
  const session = useDiagnosticSession(locale);
  const t = copy.contact;
  const details = [
    {
      icon: Mail,
      label: t.email,
      items: [{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` as string | null }],
    },
    {
      icon: Phone,
      label: t.phone,
      items: CONTACT_PHONES.map((p) => ({ label: p.label, href: p.href as string | null })),
    },
  ];

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        {session.result ? (
          <div className="mb-10">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-auto min-h-11 whitespace-normal text-left"
            >
              <PageLink locale={locale} page="diagnostic">
                <ArrowLeft aria-hidden="true" /> {t.returnToDiagnostic}
              </PageLink>
            </Button>
          </div>
        ) : null}
        <dl className="grid gap-10 md:grid-cols-2 md:gap-8">
          {details.map(({ icon: Icon, label, items }) => (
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
