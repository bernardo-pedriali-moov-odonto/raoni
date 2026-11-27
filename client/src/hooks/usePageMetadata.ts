import { useEffect } from "react";
import { useLocale } from "@/i18n/useLocale";

export function usePageMetadata(title: string, description: string) {
  const { copy } = useLocale();
  useEffect(() => {
    document.documentElement.lang = copy.language;
    document.title = title;
    const setMeta = (attribute: "name" | "property", key: string, content: string) => {
      let node = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!node) {
        node = document.createElement("meta");
        node.setAttribute(attribute, key);
        document.head.appendChild(node);
      }
      node.content = content;
    };
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:locale", copy.language.replace("-", "_"));
  }, [copy.language, title, description]);
}
