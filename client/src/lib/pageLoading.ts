import { lazy } from "react";
import { slugFromPath } from "@/i18n/translations";

const loaders = {
  home: () => import("../pages/HomePage"),
  "clinico-geral": () => import("../pages/ClinicoGeralPage"),
  lentes: () => import("../pages/LentesPage"),
  implantes: () => import("../pages/ImplantesPage"),
};

export const lazyPages = {
  home: lazy(loaders.home),
  "clinico-geral": lazy(loaders["clinico-geral"]),
  lentes: lazy(loaders.lentes),
  implantes: lazy(loaders.implantes),
};

export function pageSlugFromPath(path: string): keyof typeof loaders {
  const slug = slugFromPath(path);
  return Object.hasOwn(loaders, slug) ? slug : "home";
}

/** Keep the exported HTML visible until the entry page's code is available. */
export function preloadPage(path: string) {
  return loaders[pageSlugFromPath(path)]();
}
