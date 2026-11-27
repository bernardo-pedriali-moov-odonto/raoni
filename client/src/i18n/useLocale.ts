import { useLocation } from "wouter";
import { localeFromPath, localePath, slugFromPath, translations, type Locale, type PageSlug } from "./translations";

export function useLocale() {
  const [location, setLocation] = useLocation();
  const locale = localeFromPath(location);
  const slug = slugFromPath(location);
  const copy = translations[locale];
  const pathFor = (page: PageSlug, language = locale) => localePath(language, page);
  const changeLocale = (language: Locale) => setLocation(pathFor(slug, language));
  return { locale, slug, copy, pathFor, changeLocale };
}
