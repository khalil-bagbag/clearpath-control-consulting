import { notFound } from "@tanstack/react-router";

import { COPY } from "./copy";
import type { Locale } from "./i18n";
import { pageMeta } from "./seo";
import { getServices, type Service } from "./site";

/** Shared by the French and English palier routes. */
export function loadService(locale: Locale, slug: string): { service: Service } {
  const service = getServices(locale).find((s) => s.slug === slug);
  if (!service) throw notFound();
  return { service };
}

export function serviceHead(locale: Locale, loaderData: { service: Service } | undefined) {
  if (!loaderData) {
    return {
      meta: [{ title: COPY[locale].detail.fallbackTitle }, { name: "robots", content: "noindex" }],
    };
  }
  return pageMeta(`${loaderData.service.title} — EXIVAL Consulting`, loaderData.service.summary);
}

/** `item` is the 1-based sub-category the header menu asked to open. */
export function validateItemSearch(search: Record<string, unknown>): { item?: number } {
  const n = Number(search["item"]);
  return Number.isInteger(n) && n > 0 ? { item: n } : {};
}
