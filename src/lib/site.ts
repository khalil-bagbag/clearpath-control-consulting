export const SITE_NAME = "Elva";
export const CONTACT_EMAIL = "benkhalifamar@gmail.com";
export const CONTACT_ADDRESS = "Tunis, Tunisie";
export const CONTACT_PHONES = [
  { label: "+33 7 53 43 20 10", href: "tel:+33753432010" },
  { label: "+216 54 740 664", href: "tel:+21654740664" },
] as const;

export const NAV_ITEMS = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/diagnostic", label: "Diagnostic" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    code: "01",
    title: "Pilotage de la performance financière et contrôle de gestion",
    summary:
      "Des tableaux de bord, un budget et des prévisions fiables pour suivre vos résultats et décider sur des chiffres clairs.",
    points: [
      "Tableaux de bord et indicateurs clés pour la direction",
      "Budget, prévisions et plan de trésorerie",
      "Coûts de revient, marges et analyse des écarts",
    ],
  },
  {
    code: "02",
    title: "Pilotage du contrôle de gestion social",
    summary:
      "Une vision précise de votre masse salariale et de vos effectifs, pour anticiper leur évolution plutôt que la subir.",
    points: [
      "Suivi et prévision de la masse salariale",
      "Indicateurs sociaux : effectifs, absentéisme, rotation",
      "Budget des frais de personnel et analyse des écarts",
    ],
  },
  {
    code: "03",
    title: "Gestion des stocks et fiabilisation des inventaires",
    summary:
      "Des stocks justes en quantité comme en valeur, et des inventaires sur lesquels vos comptes peuvent s'appuyer.",
    points: [
      "Organisation des inventaires physiques et tournants",
      "Analyse des écarts d'inventaire et plans de correction",
      "Valorisation des stocks, rotation et stocks dormants",
    ],
  },
  {
    code: "04",
    title: "Contrôle de gestion des projets et de l'industrialisation",
    summary:
      "Un suivi financier de vos projets, du chiffrage initial à la mise en production, pour tenir les coûts et les délais.",
    points: [
      "Budget et suivi des coûts par projet",
      "Rentabilité des investissements et des nouveaux produits",
      "Coûts de revient en phase d'industrialisation",
    ],
  },
  {
    code: "05",
    title: "Excellence opérationnelle et transformation industrielle",
    summary:
      "Des gains de productivité mesurés et suivis, pour que vos chantiers d'amélioration se voient dans vos résultats.",
    points: [
      "Indicateurs de performance des ateliers et des sites",
      "Chiffrage et suivi des plans d'amélioration",
      "Accompagnement des projets de transformation industrielle",
    ],
  },
] as const;

export const STEPS = [
  {
    title: "Diagnostic",
    text: "Nous passons en revue vos chiffres, vos outils et vos habitudes de pilotage pour repérer ce qui manque à vos décisions.",
  },
  {
    title: "Cadrage",
    text: "Nous fixons ensemble les indicateurs, le rythme de suivi et les responsabilités de chacun.",
  },
  {
    title: "Mise en place",
    text: "Nous construisons les tableaux de bord, le budget et les modèles de coûts à partir de vos données réelles.",
  },
  {
    title: "Suivi",
    text: "Chaque mois, nous lisons les résultats avec vous et ajustons le cap quand il le faut.",
  },
] as const;
