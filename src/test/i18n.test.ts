import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { PATHS, parsePath } from "@/lib/i18n";
import { routeTree } from "@/routeTree.gen";
import { getServices, subEntries, translateSlug } from "@/lib/site";

describe("language switch", () => {
  it("recognises the same page in both languages", () => {
    expect(parsePath("/")).toEqual({ locale: "fr", page: "home" });
    expect(parsePath("/en")).toEqual({ locale: "en", page: "home" });
    expect(parsePath("/a-propos")).toEqual({ locale: "fr", page: "about" });
    expect(parsePath("/en/about/")).toEqual({ locale: "en", page: "about" });
    expect(parsePath("/en/services/inventory-management")).toEqual({
      locale: "en",
      page: "service",
      slug: "inventory-management",
    });
  });

  it("keeps the same palier when the language changes", () => {
    expect(translateSlug("stocks-et-inventaires", "fr", "en")).toBe("inventory-management");
    expect(translateSlug("operational-excellence", "en", "fr")).toBe("excellence-operationnelle");
    expect(translateSlug("inconnu", "fr", "en")).toBeUndefined();
  });

  it("has a page for every path in both languages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of [...Object.values(PATHS.fr), ...Object.values(PATHS.en)]) {
      expect(router.matchRoutes(path).at(-1)?.routeId, path).not.toBe(rootRouteId);
    }
  });
});

describe("catalogue", () => {
  it("has the same paliers, in the same order and shape, in French and English", () => {
    const shape = (locale: "fr" | "en") =>
      getServices(locale).map((s) => [
        s.code,
        s.groups.map((g) => [g.title === null, g.items.length]),
      ]);
    expect(shape("en")).toEqual(shape("fr"));
    expect(getServices("fr").map((s) => s.code)).toEqual(["01", "02", "03", "04", "05"]);
  });

  it("shows projets under the fifth palier and prestations under the others", () => {
    const [first, , , , fifth] = getServices("fr");
    expect(first && subEntries(first).titles).toHaveLength(7);
    expect(fifth && subEntries(fifth)).toEqual({
      hasProjects: true,
      titles: [
        "Excellence de la production",
        "Excellence de la maintenance et fiabilité des équipements",
        "Excellence des flux Supply Chain et des stocks",
        "Pilotage de la performance industrielle et transformation digitale",
      ],
    });
  });
});
