import finance from "@/assets/finance.webp.asset.json";
import social from "@/assets/social.webp.asset.json";
import stocks from "@/assets/stocks.webp.asset.json";
import projets from "@/assets/projets.webp.asset.json";
import excellence from "@/assets/excellence.webp.asset.json";

const PHOTOS: Record<string, { url: string; alt: string }> = {
  "01": { url: finance.url, alt: "Analyse de tableaux financiers sur un bureau professionnel" },
  "02": { url: social.url, alt: "Équipe réunie autour du pilotage des ressources humaines" },
  "03": { url: stocks.url, alt: "Contrôle des stocks dans un entrepôt organisé" },
  "04": { url: projets.url, alt: "Ingénieurs étudiant un projet en atelier industriel" },
  "05": { url: excellence.url, alt: "Ligne de production industrielle automatisée" },
};

export function servicePhoto(code: string) {
  return PHOTOS[code] ?? PHOTOS["01"];
}