import { createFileRoute } from "@tanstack/react-router";

import { CallToAction, PageIntro } from "@/components/page-intro";

const TITLE = "À propos — Méridien Conseil";
const DESCRIPTION =
  "Un cabinet de conseil en contrôle de gestion qui travaille aux côtés des dirigeants : notre approche et nos engagements.";

export const Route = createFileRoute("/a-propos")({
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
  component: AboutPage,
});

const PRINCIPLES = [
  {
    title: "La clarté avant tout",
    text: "Un bon tableau de bord tient sur une page et se lit en cinq minutes. Nous écartons tout ce qui n'aide pas à décider.",
  },
  {
    title: "Vos données, vos outils",
    text: "Nous partons de ce que vous avez déjà — comptabilité, tableur, logiciel de gestion — avant de proposer quoi que ce soit de nouveau.",
  },
  {
    title: "Transmettre, pas dépendre",
    text: "Chaque modèle que nous construisons est documenté et expliqué à vos équipes, pour qu'elles puissent le faire vivre sans nous.",
  },
  {
    title: "Confidentialité",
    text: "Vos chiffres restent les vôtres. Nous travaillons dans un cadre de confidentialité strict, défini dès le début de la mission.",
  },
];

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="À propos"
        title="Un regard extérieur, au plus près de votre activité."
        lead="Le contrôle de gestion n'est pas réservé aux grands groupes. Nous l'adaptons à la taille et au rythme des PME et des ETI."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.4fr] md:py-24">
        <div>
          <p className="eyebrow">Notre approche</p>
          <h2 className="mt-4 text-3xl leading-tight">Des chiffres au service de ceux qui dirigent.</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Beaucoup d'entreprises disposent d'une comptabilité irréprochable, mais manquent d'une
            lecture simple de leur performance : quels produits gagnent de l'argent, quels clients
            en coûtent, où part la trésorerie.
          </p>
          <p>
            Notre travail consiste à rendre ces réponses visibles, régulièrement, dans un format que
            toute l'équipe de direction comprend.
          </p>
        </div>
      </section>
      <section className="border-y border-border bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="eyebrow">Nos engagements</p>
          <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-t-2 border-primary pt-5">
                <dt className="font-display text-2xl">{p.title}</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
