import { useEffect } from "react";
import type { LeadPageOrigin } from "@shared/leads";
import { captureAttribution } from "@/lib/attribution";
import { useLocale } from "@/i18n/useLocale";
import { usePageMetadata } from "./usePageMetadata";
type SpecialtySlug = Exclude<LeadPageOrigin, "home">;
/** Locale-aware copy and metadata shared by the independent specialty screens. */
export function useSpecialtyPage(slug: SpecialtySlug) {
  const { copy, locale } = useLocale();
  const page = copy.specialty[slug];
  usePageMetadata(page.title, page.description);
  useEffect(() => {
    captureAttribution();
  }, [copy.language, page.title, page.description, locale]);
  return page;
}
