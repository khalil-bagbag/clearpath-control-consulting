import type { Locale } from "./i18n";

/** Every interface text, once per language. The catalogue itself lives in site.ts and services.en.ts. */
const fr = {
  nav: {
    home: "Accueil",
    services: "Services",
    diagnostic: "Diagnostic",
    about: "À propos",
    contact: "Contact",
  },
  header: {
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    contactCta: "Nous contacter",
    allServices: "Voir tous les services",
    language: "Langue",
    showSub: (title: string) => `Afficher le détail : ${title}`,
    projects: "Projets",
    items: "Prestations",
    seeAll: "Voir tout le palier",
  },
  footer: {
    tagline:
      "Conseil en contrôle de gestion pour les dirigeants de PME et d'ETI qui veulent piloter avec des chiffres clairs.",
    plan: "Plan",
    details: "Coordonnées",
  },
  address: "Tunis, Tunisie",
  cta: {
    title: "Parlons de vos chiffres, et de ce que vous voulez en faire.",
    text: "Un premier échange pour comprendre votre situation et voir si nous pouvons vous être utiles.",
    button: "Nous contacter",
  },
  errors: {
    notFoundTitle: "Page introuvable",
    notFoundText: "Cette page n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    errorTitle: "Cette page ne s'est pas chargée",
    errorText:
      "Un problème est survenu de notre côté. Vous pouvez réessayer ou revenir à l'accueil.",
    retry: "Réessayer",
  },
  identity: {
    eyebrow: "Notre identité",
    title: "Cinq piliers, une façon de travailler.",
    lead: "EXIVAL réunit ce que nous apportons à chaque mission.",
    sloganLabel: "Notre slogan",
    texts: [
      "Des organisations fiables et performantes, de l'atelier à la direction.",
      "Moderniser les outils, les méthodes et le pilotage grâce à la data et au digital.",
      "Mesurer la valeur créée et améliorer la performance.",
      "Des chiffres fiables et un contrôle de gestion qui éclaire les décisions.",
      "Éliminer les gaspillages pour concentrer l'effort sur l'essentiel.",
    ],
  },
  home: {
    metaTitle: "EXIVAL Consulting — Conseil en contrôle de gestion pour PME et ETI",
    metaDescription:
      "Performance financière, contrôle de gestion social, stocks, projets industriels et excellence opérationnelle : nous aidons les dirigeants de PME et d'ETI à piloter avec des chiffres clairs.",
    introEyebrow: "Qui sommes-nous",
    introTitle: [
      { text: "Un cabinet de conseil spécialisé en ", accent: false },
      { text: "contrôle de gestion", accent: true },
      { text: " et en ", accent: false },
      { text: "excellence opérationnelle", accent: true },
      { text: ".", accent: false },
    ],
    introPanel: "Notre façon d'intervenir",
    introLead:
      "Nous accompagnons les entreprises sur l'ensemble des marchés internationaux, avec des équipes sur site ou en offshore, selon le mode d'intervention qui sert le mieux leurs objectifs.",
    introPoints: [
      {
        title: "Portée internationale",
        text: "Nous intervenons sur tous les marchés, auprès d'entreprises de cultures et de secteurs variés.",
      },
      {
        title: "Projets offshore",
        text: "Nous réalisons des projets à distance, avec la même exigence de qualité, de délais et de confidentialité.",
      },
      {
        title: "Mode projet ou externalisation",
        text: "Une mission cadrée, avec des livrables définis, ou la prise en charge durable de tout ou partie de la fonction.",
      },
    ],
    servicesEyebrow: "Nos services",
    servicesTitle: "Cinq domaines pour reprendre la main sur vos chiffres.",
    servicesLink: "Le détail de chaque service",
    discover: "Découvrir",
    diagEyebrow: "Diagnostic en ligne",
    diagTitle: "Décrivez vos enjeux, découvrez les prestations qui vous correspondent.",
    diagButton: "Faire le diagnostic",
    methodEyebrow: "Notre méthode",
    methodTitle: "Du diagnostic au suivi mensuel, en quatre temps.",
    step: "Étape",
    steps: [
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
    ],
  },
  services: {
    metaTitle: "Services de contrôle de gestion — EXIVAL Consulting",
    metaDescription:
      "Performance financière, contrôle de gestion social, stocks et inventaires, projets et industrialisation, excellence opérationnelle : le détail de nos interventions.",
    eyebrow: "Services",
    title: "Ce que nous faisons, concrètement.",
    lead: "Cinq domaines d'intervention. Choisissez celui qui vous concerne pour découvrir, pas à pas, ce que nous pouvons faire pour vous.",
    count: (n: number) => `${n} prestations`,
    discover: "Découvrir",
  },
  detail: {
    fallbackTitle: "Services — EXIVAL Consulting",
    breadcrumb: "Fil d'Ariane",
    tier: (code: string) => `Palier ${code}`,
    count: (n: number) => `${n} prestations`,
    projectCount: (projects: number, n: number) => `${projects} projets · ${n} prestations`,
    chooseProject: "Choisissez un projet.",
    chooseItem: "Choisissez un sujet.",
    projectHelp: "Ouvrez un projet pour voir les prestations qu'il regroupe.",
    itemHelp: "Ouvrez une prestation pour voir ce que nous faisons, concrètement.",
    others: "Autres paliers",
    previous: "Palier précédent",
    next: "Palier suivant",
    notFoundTitle: "Ce service n'existe pas.",
    notFoundText: "Retrouvez tous nos domaines d'intervention.",
    errorTitle: "Cette page n'a pas pu s'afficher.",
    seeServices: "Voir nos services",
  },
  about: {
    metaTitle: "À propos — EXIVAL Consulting",
    metaDescription:
      "Un cabinet de conseil en contrôle de gestion qui travaille aux côtés des dirigeants : notre approche et nos engagements.",
    eyebrow: "À propos",
    title: "Un regard extérieur, au plus près de votre activité.",
    lead: "Le contrôle de gestion n'est pas réservé aux grands groupes. Nous l'adaptons à la taille et au rythme des PME et des ETI.",
    approachEyebrow: "Notre approche",
    approachTitle: "Des chiffres au service de ceux qui dirigent.",
    paragraphs: [
      "Beaucoup d'entreprises disposent d'une comptabilité irréprochable, mais manquent d'une lecture simple de leur performance : quels produits gagnent de l'argent, quels clients en coûtent, où part la trésorerie.",
      "Notre travail consiste à rendre ces réponses visibles, régulièrement, dans un format que toute l'équipe de direction comprend.",
    ],
    principlesEyebrow: "Nos engagements",
    principles: [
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
    ],
  },
  contact: {
    metaTitle: "Contact — EXIVAL Consulting",
    metaDescription:
      "Contactez EXIVAL Consulting par téléphone ou par e-mail pour convenir d'un premier échange.",
    eyebrow: "Contact",
    title: "Parlons de votre situation.",
    lead: "Un appel ou un e-mail suffit pour convenir d'un premier échange.",
    email: "E-mail",
    phone: "Téléphone",
    addressLabel: "Adresse",
    returnToDiagnostic: "Revenir à mon diagnostic",
  },
  diagnostic: {
    metaTitle: "Diagnostic — Quelles prestations EXIVAL pour vos enjeux ?",
    metaDescription:
      "Décrivez vos enjeux de contrôle de gestion en quelques lignes et recevez les prestations EXIVAL les plus adaptées à votre situation.",
    eyebrow: "Diagnostic",
    title: "Décrivez vos enjeux, nous vous orientons.",
    lead: "Quelques lignes sur votre situation suffisent. Une intelligence artificielle les analyse et vous indique les prestations EXIVAL les plus adaptées.",
    companyLabel: "Nom de l'entreprise",
    emailLabel: "E-mail",
    phoneLabel: "Téléphone",
    phoneCountryLabel: "Indicatif du pays",
    optional: "facultatif",
    requiredLegend: "Champs obligatoires",
    requiredMark: "obligatoire",
    emailValid: "Adresse e-mail valide",
    phoneValid: (number: string) => `Numéro valide : ${number}`,
    companyError: "Indiquez le nom de votre entreprise.",
    emailError: "Indiquez une adresse e-mail valide.",
    phoneError: "Indiquez un numéro de téléphone valide pour le pays choisi.",
    label: "Votre situation",
    placeholder: "Activité, taille de l'entreprise, ce qui vous manque pour piloter…",
    notStored: "Rien n'est enregistré sur ce site.",
    tooShort: (min: number) => `Décrivez votre situation en au moins ${min} caractères.`,
    tooLong: (max: number) => `Limitez votre description à ${max} caractères.`,
    examplesLabel: "Par exemple :",
    examples: [
      "Notre chiffre d'affaires progresse mais la trésorerie se tend et nous manquons de visibilité sur les marges par produit et par client.",
      "Notre masse salariale dérive sans que nous arrivions à relier les recrutements, les heures supplémentaires et le budget RH.",
      "Nos écarts d'inventaire s'accumulent sur plusieurs sites et trop de trésorerie reste immobilisée dans des stocks dormants.",
      "Nous lançons un nouveau produit industriel et devons fiabiliser son coût de revient, le business case et le suivi des CAPEX.",
      "Notre TRS plafonne à cause des arrêts machines non planifiés et nos délais de livraison clients se dégradent.",
    ],
    submit: "Analyser mon besoin",
    pending: "Analyse en cours…",
    pendingEyebrow: "Analyse en cours",
    pendingText: "Nous lisons votre description. Cela prend généralement quelques secondes.",
    primaryEyebrow: "Classification par pilier",
    primaryStatement: (pillars: { code: string; title: string }[]) =>
      pillars.length === 1
        ? `D'après les premières analyses, votre besoin se classe au niveau du pilier ${pillars.map((p) => `${p.code} — ${p.title}`).join("")}.`
        : `D'après les premières analyses, votre besoin relève de plusieurs piliers : ${pillars.map((p) => `${p.code} — ${p.title}`).join(" ; ")}.`,
    pillarsLabel: "Positionnement parmi nos cinq piliers",
    matchedBadge: "Votre besoin",
    refinementNote:
      "Un premier entretien permettra de clarifier vos besoins, de confirmer les piliers concernés et de définir vos priorités. Si votre situation couvre plusieurs domaines, nous pourrons réunir les prestations adaptées dans une offre d'accompagnement sur mesure, plutôt que de traiter chaque sujet séparément. Échangeons pour découvrir la formule la plus pertinente pour votre entreprise.",
    talk: "Découvrir mon offre sur mesure",
    aiNote:
      "Orientation générée par une IA, à confirmer lors d'un premier entretien avec le cabinet.",
    emptyEyebrow: "Résultat de l'analyse",
    emptyText:
      "Il apparaîtra ici : le ou les piliers adaptés à votre besoin, avant d'approfondir lors d'un premier entretien.",
    failure: "L'analyse n'a pas abouti. Merci de réessayer dans un instant.",
    busy: "Le service est très sollicité. Merci de réessayer dans une minute.",
    unavailable: "Le diagnostic est momentanément indisponible.",
  },
};

export type Copy = typeof fr;

const en: Copy = {
  nav: {
    home: "Home",
    services: "Services",
    diagnostic: "Assessment",
    about: "About",
    contact: "Contact",
  },
  header: {
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    contactCta: "Contact us",
    allServices: "See all services",
    language: "Language",
    showSub: (title: string) => `Show details: ${title}`,
    projects: "Projects",
    items: "Services",
    seeAll: "See the full service line",
  },
  footer: {
    tagline:
      "Management control consulting for leaders of small and mid-sized companies who want to steer with clear numbers.",
    plan: "Sitemap",
    details: "Contact details",
  },
  address: "Tunis, Tunisia",
  cta: {
    title: "Let's talk about your numbers, and what you want to do with them.",
    text: "A first conversation to understand your situation and see whether we can be useful to you.",
    button: "Contact us",
  },
  errors: {
    notFoundTitle: "Page not found",
    notFoundText: "This page doesn't exist or has been moved.",
    home: "Back to home",
    errorTitle: "This page didn't load",
    errorText: "Something went wrong on our side. You can try again or go back to the home page.",
    retry: "Try again",
  },
  identity: {
    eyebrow: "Our identity",
    title: "Five pillars, one way of working.",
    lead: "EXIVAL brings together what we deliver on every engagement.",
    sloganLabel: "Our slogan",
    texts: [
      "Reliable, high-performing organisations, from the shop floor to the boardroom.",
      "Modernising tools, methods and steering through data and digital.",
      "Measuring the value created and improving performance.",
      "Reliable numbers and management control that sheds light on decisions.",
      "Cutting waste to focus effort on what matters.",
    ],
  },
  home: {
    metaTitle: "EXIVAL Consulting — Management control consulting for SMEs and mid-caps",
    metaDescription:
      "Financial performance, HR cost control, inventory, industrial projects and operational excellence: we help leaders of small and mid-sized companies steer with clear numbers.",
    introEyebrow: "Who we are",
    introTitle: [
      { text: "A consulting firm specialised in ", accent: false },
      { text: "management control", accent: true },
      { text: " and ", accent: false },
      { text: "operational excellence", accent: true },
      { text: ".", accent: false },
    ],
    introPanel: "How we work",
    introLead:
      "We support companies across all international markets, with teams on site or offshore, in the delivery model that best serves their objectives.",
    introPoints: [
      {
        title: "International reach",
        text: "We work in every market, with companies from a wide range of cultures and sectors.",
      },
      {
        title: "Offshore projects",
        text: "We deliver projects remotely, with the same standards of quality, timing and confidentiality.",
      },
      {
        title: "Project mode or outsourcing",
        text: "A scoped engagement with defined deliverables, or the lasting management of all or part of the function.",
      },
    ],
    servicesEyebrow: "Our services",
    servicesTitle: "Five areas to take back control of your numbers.",
    servicesLink: "Details of each service",
    discover: "Discover",
    diagEyebrow: "Online assessment",
    diagTitle: "Describe your challenges and find the services that fit you.",
    diagButton: "Start the assessment",
    methodEyebrow: "Our method",
    methodTitle: "From assessment to monthly follow-up, in four steps.",
    step: "Step",
    steps: [
      {
        title: "Assessment",
        text: "We review your numbers, your tools and the way you steer the business to spot what your decisions are missing.",
      },
      {
        title: "Scoping",
        text: "Together we set the indicators, the review rhythm and everyone's responsibilities.",
      },
      {
        title: "Set-up",
        text: "We build the dashboards, the budget and the cost models from your real data.",
      },
      {
        title: "Follow-up",
        text: "Every month, we read the results with you and adjust course when needed.",
      },
    ],
  },
  services: {
    metaTitle: "Management control services — EXIVAL Consulting",
    metaDescription:
      "Financial performance, HR cost and workforce management, inventory accuracy, project financial control and operational excellence: what we do in detail.",
    eyebrow: "Services",
    title: "What we do, in practice.",
    lead: "Five areas of work. Pick the one that concerns you to discover, step by step, what we can do for you.",
    count: (n: number) => `${n} services`,
    discover: "Discover",
  },
  detail: {
    fallbackTitle: "Services — EXIVAL Consulting",
    breadcrumb: "Breadcrumb",
    tier: (code: string) => `Service line ${code}`,
    count: (n: number) => `${n} services`,
    projectCount: (projects: number, n: number) => `${projects} projects · ${n} services`,
    chooseProject: "Choose a project.",
    chooseItem: "Choose a topic.",
    projectHelp: "Open a project to see the services it brings together.",
    itemHelp: "Open a service to see what we do, in practice.",
    others: "Other service lines",
    previous: "Previous service line",
    next: "Next service line",
    notFoundTitle: "This service doesn't exist.",
    notFoundText: "Browse all our areas of work.",
    errorTitle: "This page couldn't be displayed.",
    seeServices: "See our services",
  },
  about: {
    metaTitle: "About — EXIVAL Consulting",
    metaDescription:
      "A management control consulting firm that works alongside business leaders: our approach and our commitments.",
    eyebrow: "About",
    title: "An outside view, close to your business.",
    lead: "Management control isn't reserved for large groups. We adapt it to the size and pace of small and mid-sized companies.",
    approachEyebrow: "Our approach",
    approachTitle: "Numbers that serve the people who lead.",
    paragraphs: [
      "Many companies have flawless accounting but lack a simple reading of their performance: which products make money, which customers cost money, where the cash goes.",
      "Our job is to make those answers visible, regularly, in a format the whole leadership team understands.",
    ],
    principlesEyebrow: "Our commitments",
    principles: [
      {
        title: "Clarity first",
        text: "A good dashboard fits on one page and reads in five minutes. We leave out everything that doesn't help you decide.",
      },
      {
        title: "Your data, your tools",
        text: "We start from what you already have — accounting, spreadsheets, management software — before suggesting anything new.",
      },
      {
        title: "Hand over, not hold on",
        text: "Every model we build is documented and explained to your teams, so they can keep it alive without us.",
      },
      {
        title: "Confidentiality",
        text: "Your numbers stay yours. We work within a strict confidentiality framework, set at the very start of the engagement.",
      },
    ],
  },
  contact: {
    metaTitle: "Contact — EXIVAL Consulting",
    metaDescription:
      "Contact EXIVAL Consulting by phone or email to arrange an initial conversation.",
    eyebrow: "Contact",
    title: "Let's talk about your situation.",
    lead: "A call or an email is all it takes to arrange a first conversation.",
    email: "Email",
    phone: "Phone",
    addressLabel: "Address",
    returnToDiagnostic: "Return to my assessment",
  },
  diagnostic: {
    metaTitle: "Assessment — Which EXIVAL services fit your challenges?",
    metaDescription:
      "Describe your management control challenges in a few lines and get the EXIVAL services best suited to your situation.",
    eyebrow: "Assessment",
    title: "Describe your challenges, we point the way.",
    lead: "A few lines about your situation are enough. An artificial intelligence reads them and tells you which EXIVAL services fit best.",
    companyLabel: "Company name",
    emailLabel: "Email",
    phoneLabel: "Phone",
    phoneCountryLabel: "Country code",
    optional: "optional",
    requiredLegend: "Required fields",
    requiredMark: "required",
    emailValid: "Valid email address",
    phoneValid: (number: string) => `Valid number: ${number}`,
    companyError: "Enter your company name.",
    emailError: "Enter a valid email address.",
    phoneError: "Enter a valid phone number for the selected country.",
    label: "Your situation",
    placeholder: "Business, company size, what you are missing to steer…",
    notStored: "Nothing is stored on this site.",
    tooShort: (min: number) => `Describe your situation in at least ${min} characters.`,
    tooLong: (max: number) => `Keep your description under ${max} characters.`,
    examplesLabel: "For example:",
    examples: [
      "Our revenue is growing, yet cash is getting tight and we lack visibility into margins by product and by customer.",
      "Our payroll costs are drifting and we struggle to link hiring, overtime and our HR budget.",
      "Inventory variances keep piling up across sites and too much cash is tied up in slow-moving stock.",
      "We are launching a new industrial product and need a reliable unit cost, business case and CAPEX tracking.",
      "Our OEE is stalling because of unplanned machine downtime and our on-time delivery rate is slipping.",
    ],
    submit: "Analyse my need",
    pending: "Analysing…",
    pendingEyebrow: "Analysing",
    pendingText: "We are reading your description. This usually takes a few seconds.",
    primaryEyebrow: "Pillar classification",
    primaryStatement: (pillars: { code: string; title: string }[]) =>
      pillars.length === 1
        ? `Based on our initial analysis, your need falls under pillar ${pillars.map((p) => `${p.code} — ${p.title}`).join("")}.`
        : `Based on our initial analysis, your need spans several pillars: ${pillars.map((p) => `${p.code} — ${p.title}`).join("; ")}.`,
    pillarsLabel: "Position across our five pillars",
    matchedBadge: "Your need",
    refinementNote:
      "An initial conversation will clarify your needs, confirm the relevant pillars and define your priorities. If your situation spans several areas, we can bring the appropriate services together in a tailored support package, rather than address each topic separately. Let's talk about the approach best suited to your business.",
    talk: "Explore my tailored offer",
    aiNote:
      "Guidance generated by an AI, to be confirmed during an initial conversation with the firm.",
    emptyEyebrow: "Analysis result",
    emptyText:
      "It will appear here: the pillar or pillars suited to your need, before we explore it further in a first conversation.",
    failure: "The analysis didn't complete. Please try again in a moment.",
    busy: "The service is very busy. Please try again in a minute.",
    unavailable: "The assessment is temporarily unavailable.",
  },
};

export const COPY: Record<Locale, Copy> = { fr, en };
