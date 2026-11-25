import { useEffect } from "react";
import type { LeadPageOrigin } from "@shared/leads";
import { siteConfig } from "@/config/siteConfig";
import { captureAttribution } from "@/lib/attribution";

type SpecialtySlug = Exclude<LeadPageOrigin, "home">;

/** Shared browser behavior, not a shared page composition. */
export function useSpecialtyPage(slug: SpecialtySlug) {
  const page = siteConfig.landingPages[slug];
  useEffect(() => {
    captureAttribution();
    document.title = page.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = page.description;
  }, [page.title, page.description]);
  const bio = siteConfig.team.find(person => person.cro === page.cro)?.bio;
  return { ...page, approvedBio: bio && !bio.startsWith("[") ? bio : undefined };
}
