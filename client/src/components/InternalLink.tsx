import type { AnchorHTMLAttributes } from "react";
import { Link } from "wouter";

export function InternalLink({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = href.split("#")[1];
        if (hash) {
          window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 60);
        }
      }}
    />
  );
}
