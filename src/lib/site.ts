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
    title: "Pilotage de la performance",
    summary:
      "Des tableaux de bord lisibles, centrés sur les quelques indicateurs qui orientent vraiment vos décisions.",
    points: [
      "Choix des indicateurs clés par activité",
      "Tableaux de bord mensuels pour la direction",
      "Analyse des écarts et plans d'action",
    ],
  },
  {
    code: "02",
    title: "Budget et prévisions",
    summary:
      "Un processus budgétaire simple, partagé avec vos équipes, et des prévisions mises à jour au fil de l'année.",
    points: [
      "Construction du budget annuel",
      "Prévisions glissantes et scénarios",
      "Plan de trésorerie à 12 mois",
    ],
  },
  {
    code: "03",
    title: "Coûts et marges",
    summary:
      "Savoir ce que rapporte chaque produit, chaque client, chaque site — pour fixer vos prix et arbitrer en connaissance de cause.",
    points: [
      "Calcul des coûts de revient",
      "Rentabilité par produit, client et canal",
      "Seuils de rentabilité et aide à la tarification",
    ],
  },
  {
    code: "04",
    title: "Contrôle de gestion à temps partagé",
    summary:
      "Un contrôleur de gestion expérimenté à vos côtés quelques jours par mois, sans recrutement à temps plein.",
    points: [
      "Clôtures et reporting mensuels",
      "Préparation des comités de direction",
      "Formation de vos équipes aux outils",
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
