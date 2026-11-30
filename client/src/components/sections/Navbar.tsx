import { useEffect, useState, type MouseEvent } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { useLocation } from "wouter";
import { BrandLogotype } from "@/components/BrandLogotype";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { InternalLink } from "@/components/InternalLink";
import { localeInfo, localizedWhatsApp, microcopy, type Locale } from "@/i18n/translations";
import { useLocale } from "@/i18n/useLocale";

function Flag({ locale }: { locale: "br" | "es" | "us" }) {
  if (locale === "br") return <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true"><rect width="24" height="16" fill="#198754"/><path d="m12 2 9 6-9 6-9-6z" fill="#f5d547"/><circle cx="12" cy="8" r="3" fill="#2356a5"/><path d="M9.5 7.7c1.8-.6 3.6-.4 5.2.5" fill="none" stroke="#fff" strokeWidth=".45"/></svg>;
  if (locale === "es") return <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true"><rect width="24" height="16" fill="#c82434"/><rect y="4" width="24" height="8" fill="#f5c548"/></svg>;
  return <svg viewBox="0 0 24 16" className="h-full w-full" aria-hidden="true">
    <rect width="24" height="16" fill="#fff"/>
    {Array.from({ length: 7 }, (_, index) => <rect key={index} y={index * 32 / 13} width="24" height={16 / 13} fill="#B22234"/>)}
    <rect width="10" height={112 / 13} fill="#3C3B6E"/>
    {Array.from({ length: 9 }, (_, row) =>
      Array.from({ length: row % 2 === 0 ? 6 : 5 }, (_, column) =>
        <path key={`${row}-${column}`} d="M0-.43.1-.14.41-.13.17.06.25.36 0 .19-.25.36-.17.06-.41-.13-.1-.14Z" transform={`translate(${row % 2 === 0 ? .85 + column * 1.66 : 1.68 + column * 1.66} ${.55 + row * .94})`} fill="#fff"/>
      )
    )}
  </svg>;
}

const locales: Locale[] = ["pt", "es", "en"];
export function Navbar({ whatsappMessage }: { whatsappMessage?: string } = {}) {
  const [location] = useLocation();
  const { locale, slug, copy, pathFor, changeLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); document.getElementById("mobile-navigation-toggle")?.focus(); } };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);
  const schedule = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault(); close();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    document.getElementById("agendar")?.scrollIntoView({ behavior });
  };
  const nav = (mobile = false) => (["home", "clinico-geral", "lentes", "implantes"] as const).map((page) => (
    <InternalLink key={page} href={pathFor(page)} onClick={close} aria-current={slug === page ? "page" : undefined}
      className={`${mobile ? "border-b border-[#e2d9ce] py-4 text-sm" : "inline-flex min-h-11 items-center whitespace-nowrap border-b text-[10px] uppercase tracking-[.12em]"} ${slug === page ? "border-[#B8965A] font-semibold text-[#8C735B]" : "border-transparent text-[#5c574f] hover:border-[#B8965A] hover:text-[#8C735B]"}`}>
      {copy.nav[page]}
    </InternalLink>
  ));
  const message = whatsappMessage || localizedWhatsApp(locale, "default");
  const selector = (mobile = false) => <div className={`flex items-center ${mobile ? "justify-start gap-3 border-t border-[#e2d9ce] py-4" : "gap-1"}`} role="group" aria-label={microcopy[locale].localeSelector}>
    {locales.map((code) => <button key={code} type="button" onClick={() => { changeLocale(code); close(); }} aria-label={localeInfo[code].label} aria-pressed={locale === code}
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[9px] font-semibold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] ${locale === code ? "bg-[#E8DDD1] text-[#2E241C]" : "text-[#6e6256] hover:bg-[#F3ECE4]"}`}>
      <span className="h-[14px] w-5 overflow-hidden rounded-[2px]"><Flag locale={localeInfo[code].flag}/></span><span>{localeInfo[code].code}</span>
    </button>)}
  </div>;
  return <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${scrolled ? "border-[#e2d9ce] bg-[#faf8f5]/95 shadow-[0_6px_24px_rgba(24,24,26,.05)] backdrop-blur-md" : "border-[#e2d9ce]/70 bg-[#faf8f5]/90 backdrop-blur-md"}`}>
    <nav aria-label={copy.navLabel} className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
      <InternalLink href={pathFor("home")} aria-label={`${siteConfig.brandName} — ${copy.nav.home}`} onClick={close} className="shrink-0"><BrandLogotype/></InternalLink>
      <div className="hidden items-center gap-3 lg:flex xl:gap-5">{nav()}</div>
      <div className="hidden items-center gap-3 lg:flex">{selector()}<a aria-label={copy.whatsappAria} href={whatsappLink(message)} target="_blank" rel="noreferrer" className="text-[#8a6d4b] transition hover:text-[#2E241C]"><MessageCircle size={17} strokeWidth={1.5}/></a><a href="#agendar" onClick={schedule} className="booking-pop inline-flex min-h-11 items-center whitespace-nowrap rounded-sm bg-[#8C735B] px-5 text-[9px] font-semibold uppercase tracking-[.14em] text-[#FAF8F5]">{copy.booking}</a></div>
      <button id="mobile-navigation-toggle" type="button" aria-label={open ? copy.close : copy.openMenu} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#e2d9ce] text-[#2E241C] lg:hidden">{open ? <X size={19}/> : <Menu size={19}/>}</button>
    </nav>
    <div id="mobile-navigation" hidden={!open} className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#e2d9ce] bg-[#faf8f5] px-5 pb-6 lg:hidden">
      <nav aria-label={copy.navLabel} className="flex flex-col">{nav(true)}</nav>
      {selector(true)}
      <div className="flex gap-3"><a href="#agendar" onClick={schedule} className="booking-pop flex min-h-12 flex-1 items-center justify-center rounded-sm bg-[#8C735B] text-[9px] font-semibold uppercase tracking-[.14em] text-[#FAF8F5]">{copy.booking}</a><a aria-label={copy.whatsappAria} href={whatsappLink(message)} target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center border border-[#d8cfc3] text-[#8a6d4b]"><MessageCircle size={18}/></a></div>
    </div>
  </header>;
}
