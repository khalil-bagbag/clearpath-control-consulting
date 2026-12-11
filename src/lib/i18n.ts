import { useRouterState } from "@tanstack/react-router";

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = { fr: "Français", en: "English" };

/** Every page exists once per language; French has no prefix, English lives under /en. */
export const PATHS = {
  fr: {
    home: "/",
    services: "/services",
    diagnostic: "/diagnostic",
    about: "/a-propos",
    contact: "/contact",
  },
  en: {
    home: "/en",
    services: "/en/services",
    diagnostic: "/en/diagnostic",
    about: "/en/about",
    contact: "/en/contact",
  },
} as const;

export type PageKey = keyof (typeof PATHS)["fr"];
export const PAGE_KEYS = ["home", "services", "diagnostic", "about", "contact"] as const;

export type ParsedPath =
  { locale: Locale; page: PageKey } | { locale: Locale; page: "service"; slug: string };

/** Which page and language a URL path shows, so the language switch can keep the same page. */
export function parsePath(pathname: string): ParsedPath {
  const segments = pathname.split("/").filter(Boolean);
  const locale: Locale = segments[0] === "en" ? "en" : "fr";
  const [first, second] = locale === "en" ? segments.slice(1) : segments;
  if (first === "services") {
    return second ? { locale, page: "service", slug: second } : { locale, page: "services" };
  }
  if (first === "diagnostic") return { locale, page: "diagnostic" };
  if (first === "a-propos" || first === "about") return { locale, page: "about" };
  if (first === "contact") return { locale, page: "contact" };
  return { locale, page: "home" };
}

export function useLocale(): Locale {
  return useRouterState({ select: (s) => parsePath(s.location.pathname).locale });
}
