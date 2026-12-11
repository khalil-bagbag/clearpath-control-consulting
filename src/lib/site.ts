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
      "Accompagner la direction dans le pilotage de la rentabilité, la maîtrise des coûts et la prise de décision grâce à une information financière fiable et des analyses orientées résultats.",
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
      "Donner aux équipes RH et à la direction une vision fiable des effectifs, de la masse salariale et des indicateurs sociaux pour mieux anticiper et maîtriser les coûts.",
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
      "Améliorer la fiabilité et la visibilité des stocks afin de réduire les écarts, limiter les immobilisations et renforcer le pilotage multisite.",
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
      "Sécuriser les décisions de développement et d'investissement en intégrant les enjeux économiques dès la conception, puis en suivant les coûts jusqu'au lancement industriel.",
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
      "Améliorer durablement la performance industrielle en agissant sur la productivité, la fiabilité des équipements, les flux et le pilotage de la performance.",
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
