import finance from "@/assets/finance-elva.webp.asset.json";
import social from "@/assets/social-elva.webp.asset.json";
import stocks from "@/assets/stocks-elva.webp.asset.json";
import projets from "@/assets/projets-elva.webp.asset.json";
import excellence from "@/assets/excellence-elva.webp.asset.json";

const PHOTOS: Record<string, { url: string; alt: string }> = {
  "01": { url: finance.url, alt: "Analyse de graphiques financiers dans un bureau, en soirée" },
  "02": { url: social.url, alt: "Équipe organisant des figurines autour d'un tableau de suivi des effectifs" },
  "03": { url: stocks.url, alt: "Contrôle d'une étiquette dans une allée d'entrepôt bien rangée" },
  "04": { url: projets.url, alt: "Deux ingénieurs examinant une pièce prototype sur des plans" },
  "05": { url: excellence.url, alt: "Ligne de production robotisée observée par un ingénieur" },
};

export function servicePhoto(code: string) {
  return PHOTOS[code] ?? PHOTOS["01"];
}