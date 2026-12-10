import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageIntro } from "@/components/page-intro";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_SUBJECTS, contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

const TITLE = "Contact — Méridien Conseil";
const DESCRIPTION =
  "Décrivez-nous votre besoin en contrôle de gestion : pilotage, budget, coûts ou accompagnement à temps partagé.";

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

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

function ContactPage() {
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });
  const [errors, setErrors] = useState<FieldErrors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const parsed = contactSchema.safeParse({
      name: text("name"),
      company: text("company"),
      email: text("email"),
      phone: text("phone"),
      subject: text("subject"),
      message: text("message"),
    });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "message") {
          next[field] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Parlez-nous de votre situation."
        lead="Quelques lignes suffisent. Nous revenons vers vous pour convenir d'un premier échange."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_1fr] md:gap-16 md:py-24">
        {mutation.isSuccess ? (
          <div role="status" className="rounded-lg border border-border bg-card p-8">
            <CheckCircle2 className="size-8 text-copper" />
            <h2 className="mt-4 text-3xl">Votre demande est bien envoyée.</h2>
            <p className="mt-3 text-muted-foreground">
              Merci. Nous l'avons bien reçue et nous vous répondrons à l'adresse indiquée.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nom et prénom</Label>
                <Input id="name" name="name" autoComplete="name" className="h-12 bg-card" aria-invalid={Boolean(errors.name)} />
                {errors.name ? <p className="text-sm text-destructive">{errors.name}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Société</Label>
                <Input id="company" name="company" autoComplete="organization" className="h-12 bg-card" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" name="email" type="email" autoComplete="email" className="h-12 bg-card" aria-invalid={Boolean(errors.email)} />
                {errors.email ? <p className="text-sm text-destructive">{errors.email}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone (facultatif)</Label>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" className="h-12 bg-card" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Sujet</Label>
              <select
                id="subject"
                name="subject"
                defaultValue={CONTACT_SUBJECTS[0]}
                className="h-12 w-full rounded-md border border-input bg-card px-3 text-base focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-hidden md:text-sm"
              >
                {CONTACT_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Votre besoin</Label>
              <Textarea id="message" name="message" rows={6} className="bg-card" aria-invalid={Boolean(errors.message)} />
              {errors.message ? <p className="text-sm text-destructive">{errors.message}</p> : null}
            </div>
            {mutation.isError ? (
              <p role="alert" className="text-sm text-destructive">
                L'envoi n'a pas abouti. Merci de réessayer dans un instant.
              </p>
            ) : null}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
            >
              {mutation.isPending ? "Envoi en cours…" : "Envoyer la demande"}
            </button>
          </form>
        )}

        <aside className="h-fit border-t-2 border-primary pt-6">
          <p className="eyebrow">Coordonnées</p>
          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-muted-foreground">Adresse</dt>
              <dd className="mt-1">[Adresse du cabinet]</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Téléphone</dt>
              <dd className="mt-1">[Téléphone]</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">E-mail</dt>
              <dd className="mt-1">[Adresse e-mail]</dd>
            </div>
          </dl>
        </aside>
      </section>
    </>
  );
}
