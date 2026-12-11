import type { Locale } from "./i18n";
import { SERVICES_EN } from "./services.en";

export const SITE_NAME = "EXIVAL Consulting";
/** The firm's slogan and the meaning of its name, as given by the owner; same in every language. */
export const SLOGAN = "Think Lean. Drive Finance.";
export const NAME_LETTERS = [
  { letter: "EX", word: "Excellence" },
  { letter: "I", word: "Innovation" },
  { letter: "V", word: "Value" },
  { letter: "A", word: "Accounting & Management Control" },
  { letter: "L", word: "Lean" },
] as const;
export const CONTACT_EMAIL = "benkhalifamar@gmail.com";
export const CONTACT_PHONES = [
  { label: "+33 7 53 43 20 10", href: "tel:+33753432010" },
  { label: "+216 54 740 664", href: "tel:+21654740664" },
] as const;

export type ServiceItem = { title: string; text: string };
/** A "projet" inside a palier; title is null when the palier has no projets. */
export type ServiceGroup = { title: string | null; items: ServiceItem[] };
export type Service = {
  code: string;
  slug: string;
  title: string;
  summary: string;
  groups: ServiceGroup[];
};

export const SERVICES: Service[] = [
  {
    code: "01",
    slug: "performance-financiere",
    title: "Pilotage de la performance financière et contrôle de gestion",
    summary:
      "Accompagner la direction dans le pilotage de la rentabilité, la maîtrise des coûts et la prise de décision grâce à une information financière fiable et des analyses orientées résultats.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Organisation et transformation du contrôle de gestion",
            text: "Structurer la fonction, clarifier les responsabilités et optimiser les processus : budgets, prévisions glissantes, clôtures mensuelles, consolidation multisite et fiabilisation des données.",
          },
          {
            title: "Comptabilité analytique et modèle de coûts",
            text: "Concevoir ou optimiser les axes analytiques, les règles d’imputation et les méthodes de calcul des coûts pour mesurer la performance par activité.",
          },
          {
            title: "Planification stratégique et business plans",
            text: "Construire des plans à 3 ou 5 ans, élaborer des business plans et simuler différents scénarios pour éclairer les décisions stratégiques.",
          },
          {
            title: "Rentabilité produits, clients et mix commercial",
            text: "Analyser les marges par produit et client, mesurer les effets du mix et identifier les leviers d’amélioration de l’EBITDA.",
          },
          {
            title: "Reporting de direction et analyse de la performance",
            text: "Créer des tableaux de bord et scorecards, analyser les écarts et traduire les indicateurs opérationnels et industriels en impacts financiers.",
          },
          {
            title: "Trésorerie et optimisation du BFR",
            text: "Construire les prévisions de trésorerie, suivre les flux de cash et identifier les leviers d’optimisation du besoin en fonds de roulement.",
          },
          {
            title: "Pilotage des investissements CAPEX",
            text: "Évaluer les projets d’investissement, mesurer leur retour sur investissement (ROI), hiérarchiser les priorités et suivre les gains attendus.",
          },
        ],
      },
    ],
  },
  {
    code: "02",
    slug: "controle-de-gestion-social",
    title: "Pilotage du contrôle de gestion social",
    summary:
      "Donner aux équipes RH et à la direction une vision fiable des effectifs, de la masse salariale et des indicateurs sociaux pour mieux anticiper et maîtriser les coûts.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Maîtrise de la masse salariale",
            text: "Analyser et piloter les coûts de personnel, suivre leurs évolutions et identifier les principaux facteurs de variation.",
          },
          {
            title: "Budget RH et prévisions des effectifs",
            text: "Construire le budget des effectifs et de la masse salariale, élaborer des prévisions et simuler les impacts des évolutions d’organisation.",
          },
          {
            title: "Reporting RH et analyse des données sociales",
            text: "Créer des reportings et tableaux de bord sociaux, notamment sous Power BI, pour suivre les effectifs, les coûts et les indicateurs clés.",
          },
        ],
      },
    ],
  },
  {
    code: "03",
    slug: "stocks-et-inventaires",
    title: "Gestion des stocks et fiabilisation des inventaires",
    summary:
      "Améliorer la fiabilité et la visibilité des stocks afin de réduire les écarts, limiter les immobilisations et renforcer le pilotage multisite.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Programme d'excellence et de fiabilisation des stocks",
            text: "Renforcer la fiabilité des données grâce aux inventaires tournants, aux procédures, au contrôle interne et à l’analyse des écarts.",
          },
          {
            title: "Optimisation du BFR et réduction des stocks dormants",
            text: "Réduire les stocks immobilisés, identifier les articles dormants ou excédentaires et définir des actions pour améliorer le BFR.",
          },
          {
            title: "Digitalisation du pilotage des stocks",
            text: "Automatiser le reporting et déployer des tableaux de bord Power BI pour suivre les stocks et les indicateurs clés sur plusieurs sites.",
          },
        ],
      },
    ],
  },
  {
    code: "04",
    slug: "projets-et-industrialisation",
    title: "Contrôle de gestion des projets et de l’industrialisation",
    summary:
      "Sécuriser les décisions de développement et d’investissement en intégrant les enjeux économiques dès la conception, puis en suivant les coûts jusqu’au lancement industriel.",
    groups: [
      {
        title: null,
        items: [
          {
            title: "Étude de faisabilité et business case produit",
            text: "Évaluer la viabilité économique d’un nouveau produit à travers une étude de faisabilité, un business case et des scénarios de rentabilité.",
          },
          {
            title: "Modélisation des coûts et optimisation économique",
            text: "Estimer les coûts de revient prévisionnels, définir les coûts standards et comparer les options Make or Buy pour éclairer les choix.",
          },
          {
            title: "Pilotage financier du développement et de la R&D",
            text: "Suivre les dépenses de développement, construire le budget d’industrialisation et contrôler les coûts engagés tout au long du projet.",
          },
          {
            title: "Pilotage économique de l’industrialisation",
            text: "Suivre les CAPEX, les coûts de pré-industrialisation, le lancement et la montée en cadence pour maîtriser le coût du projet.",
          },
          {
            title: "Performance économique après lancement",
            text: "Mesurer la rentabilité réelle, analyser les écarts par rapport au business case et mettre en place des tableaux de bord de suivi.",
          },
        ],
      },
    ],
  },
  {
    code: "05",
    slug: "excellence-operationnelle",
    title: "Excellence opérationnelle et transformation industrielle",
    summary:
      "Améliorer durablement la performance industrielle en agissant sur la productivité, la fiabilité des équipements, les flux et le pilotage de la performance.",
    groups: [
      {
        title: "Excellence de la production",
        items: [
          {
            title: "Performance et organisation de la production",
            text: "Diagnostiquer l’organisation, clarifier les responsabilités, structurer les processus et renforcer la polyvalence des équipes.",
          },
          {
            title: "Standards de travail et maîtrise des processus",
            text: "Définir des standards de travail, gammes opératoires et instructions de production pour homogénéiser les pratiques.",
          },
          {
            title: "Amélioration du TRS et de la productivité",
            text: "Améliorer le TRS en réduisant les arrêts, micro-arrêts et pertes de cadence, tout en optimisant la productivité des équipes et des ressources.",
          },
          {
            title: "Déploiement du Lean Manufacturing",
            text: "Déployer les outils Lean (5S, Kaizen, Lean Six Sigma, SMED, TPM, Kanban, management visuel et analyse des causes) pour éliminer les gaspillages.",
          },
        ],
      },
      {
        title: "Excellence de la maintenance et fiabilité des équipements",
        items: [
          {
            title: "Fiabilité et performance de la maintenance",
            text: "Évaluer l’organisation de la maintenance, clarifier les responsabilités et structurer les processus pour améliorer la disponibilité des équipements.",
          },
          {
            title: "Optimisation de la maintenance préventive",
            text: "Construire et optimiser les plans de maintenance préventive et les gammes d’intervention pour réduire les pannes non planifiées.",
          },
          {
            title: "Déploiement de la maintenance prédictive",
            text: "Développer une approche prédictive fondée sur le suivi de l’état des équipements et l’analyse des défaillances.",
          },
          {
            title: "Amélioration de la fiabilité des équipements",
            text: "Suivre les indicateurs MTBF et MTTR et réduire les pannes pour augmenter la disponibilité des équipements.",
          },
          {
            title: "Optimisation de la GMAO et des pièces de rechange",
            text: "Structurer la GMAO et les ordres de travail, optimiser les contrats et ajuster les stocks de pièces détachées.",
          },
        ],
      },
      {
        title: "Excellence des flux Supply Chain et des stocks",
        items: [
          {
            title: "Optimisation des flux et de la chaîne logistique",
            text: "Améliorer les processus Supply Chain, de la planification à la livraison, pour fluidifier les flux et renforcer la performance.",
          },
          {
            title: "Planification et ordonnancement de la production",
            text: "Optimiser la planification, l’ordonnancement et l’utilisation des capacités industrielles afin d’équilibrer charge et ressources.",
          },
          {
            title: "Performance des achats et des fournisseurs",
            text: "Optimiser les approvisionnements, maîtriser les délais et renforcer le suivi de la performance fournisseurs.",
          },
          {
            title: "Performance des entrepôts et logistique interne",
            text: "Améliorer la réception, le stockage, la préparation, la manutention et l’expédition pour réduire les délais et coûts logistiques.",
          },
          {
            title: "Amélioration du taux de service et des livraisons OTIF",
            text: "Améliorer le taux de service et la fiabilité des livraisons en renforçant le respect des délais et la livraison complète.",
          },
        ],
      },
      {
        title: "Pilotage de la performance industrielle et transformation digitale",
        items: [
          {
            title: "Pilotage de la performance industrielle par les KPI",
            text: "Définir les indicateurs clés, les objectifs et les règles de mesure pour partager une vision claire de la performance.",
          },
          {
            title: "Tableaux de bord de performance industrielle",
            text: "Concevoir des tableaux de bord de production, maintenance, qualité et Supply Chain pour faciliter le pilotage.",
          },
          {
            title: "Fiabilisation et intégration des données industrielles",
            text: "Structurer et fiabiliser les données issues des ERP, MES, GMAO et fichiers opérationnels pour disposer d’une information cohérente.",
          },
          {
            title: "Management quotidien de la performance",
            text: "Déployer des rituels quotidiens, réunions SQCDP et pratiques de management visuel pour accélérer la résolution des problèmes.",
          },
          {
            title: "Maîtrise des coûts industriels et de la productivité",
            text: "Suivre les coûts, analyser les écarts de productivité et mesurer les gains opérationnels.",
          },
          {
            title: "Feuille de route d’amélioration continue",
            text: "Construire et piloter une feuille de route avec objectifs mesurables, responsables, échéances et suivi des gains.",
          },
        ],
      },
    ],
  },
];

export function serviceItems(service: Service): ServiceItem[] {
  return service.groups.flatMap((g) => g.items);
}

/** The catalogue in one language; both languages share codes, order and structure. */
export function getServices(locale: Locale): Service[] {
  return locale === "en" ? SERVICES_EN : SERVICES;
}

/** Slug of the same palier in another language, for the language switch. */
export function translateSlug(slug: string, from: Locale, to: Locale): string | undefined {
  const code = getServices(from).find((s) => s.slug === slug)?.code;
  return getServices(to).find((s) => s.code === code)?.slug;
}

/** What the header shows under a palier: its projets when it has some, else its prestations. */
export function subEntries(service: Service): { hasProjects: boolean; titles: string[] } {
  const hasProjects = service.groups.some((g) => g.title !== null);
  return {
    hasProjects,
    titles: hasProjects
      ? service.groups.map((g) => g.title ?? "")
      : serviceItems(service).map((item) => item.title),
  };
}
