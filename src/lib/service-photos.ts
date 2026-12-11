import finance from "@/assets/finance-elva.webp.asset.json";
import social from "@/assets/social-elva.webp.asset.json";
import stocks from "@/assets/stocks-elva.webp.asset.json";
import projets from "@/assets/projets-elva.webp.asset.json";
import excellence from "@/assets/excellence-elva.webp.asset.json";

import type { Locale } from "./i18n";

const PHOTOS: Record<string, { url: string; alt: Record<Locale, string> }> = {
  "01": {
    url: finance.url,
    alt: {
      fr: "Analyse de graphiques financiers dans un bureau, en soirée",
      en: "Reviewing financial charts in an office at dusk",
    },
  },
  "02": {
    url: social.url,
    alt: {
      fr: "Équipe organisant des figurines autour d'un tableau de suivi des effectifs",
      en: "Team arranging figurines around a headcount dashboard",
    },
  },
  "03": {
    url: stocks.url,
    alt: {
      fr: "Contrôle d'une étiquette dans une allée d'entrepôt bien rangée",
      en: "Scanning a label in a tidy warehouse aisle",
    },
  },
  "04": {
    url: projets.url,
    alt: {
      fr: "Deux ingénieurs examinant une pièce prototype sur des plans",
      en: "Two engineers examining a prototype part over drawings",
    },
  },
  "05": {
    url: excellence.url,
    alt: {
      fr: "Ligne de production robotisée observée par un ingénieur",
      en: "Engineer watching a robotic production line",
    },
  },
};

export function servicePhoto(code: string, locale: Locale): { url: string; alt: string } {
  const photo = PHOTOS[code];
  return photo ? { url: photo.url, alt: photo.alt[locale] } : { url: finance.url, alt: "" };
}
