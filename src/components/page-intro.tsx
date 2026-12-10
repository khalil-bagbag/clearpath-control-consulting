import { Link } from "@tanstack/react-router";

export function PageIntro({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between md:py-20">
        <div>
          <h2 className="max-w-xl text-3xl leading-tight sm:text-4xl">
            Parlons de vos chiffres, et de ce que vous voulez en faire.
          </h2>
          <p className="mt-4 max-w-lg text-primary-foreground/75">
            Un premier échange pour comprendre votre situation et voir si nous pouvons vous être utiles.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-copper px-6 font-medium text-copper-foreground transition-opacity hover:opacity-90"
        >
          Demander un échange
        </Link>
      </div>
    </section>
  );
}
