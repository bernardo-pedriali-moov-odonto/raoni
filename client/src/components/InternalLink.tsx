import type { AnchorHTMLAttributes } from "react";
import { Link } from "wouter";
import { localeFromPath } from "@/i18n/translations";
import { useLocation } from "wouter";

export function InternalLink({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const [current] = useLocation();
  const locale = localeFromPath(current);
  const localizedHref = href === "/" ? `/${locale === "en" ? "in" : locale}` : /^\/(clinico-geral|lentes|implantes)$/.test(href) ? `/${locale === "en" ? "in" : locale}${href}` : href;
  return (
    <Link
      href={localizedHref}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = href.split("#")[1];
        if (hash) {
          const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
          window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior }), 60);
        }
      }}
    />
  );
}
