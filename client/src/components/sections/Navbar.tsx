import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { useLocation } from "wouter";
import { BrandLogotype } from "@/components/BrandLogotype";
import { whatsappLink } from "@/config/siteConfig";
import { InternalLink } from "@/components/InternalLink";

const pages = [
  ["Início", "/"],
  ["Clínico Geral", "/clinico-geral"],
  ["Lentes", "/lentes"],
  ["Implantes", "/implantes"],
] as const;

export function Navbar({ whatsappMessage }: { whatsappMessage?: string } = {}) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("mobile-navigation-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const schedule = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    close();
    document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${scrolled ? "border-[#e2d9ce] bg-[#faf8f5]/95 shadow-[0_6px_24px_rgba(24,24,26,.05)] backdrop-blur-md" : "border-[#e2d9ce]/70 bg-[#faf8f5]/85 backdrop-blur-md"}`}>
      <nav aria-label="Navegação principal" className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        <InternalLink href="/" aria-label="Raoni Odontologia Estética — início" onClick={close} className="shrink-0"><BrandLogotype /></InternalLink>
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {pages.map(([name, href]) => (
            <InternalLink key={href} href={href} aria-current={location === href ? "page" : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap border-b text-[10px] font-medium uppercase tracking-[.12em] transition-colors ${location === href ? "border-[#B8965A] text-[#B8965A]" : "border-transparent text-[#5c574f] hover:border-[#B8965A] hover:text-[#B8965A]"}`}>
              {name}
            </InternalLink>
          ))}
        </div>
        <div className="hidden items-center gap-5 lg:flex">
          <a aria-label="WhatsApp da clínica" href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer" className="text-[#8a6d4b] transition hover:text-[#1e1d1b]"><MessageCircle size={17} strokeWidth={1.5} /></a>
          <a href="#agendar" onClick={schedule} className="inline-flex min-h-11 items-center whitespace-nowrap bg-[#8C735B] px-5 text-[9px] font-semibold uppercase tracking-[.14em] text-[#FAF8F5] transition-colors hover:bg-[#755E49]">Agendar Avaliação</a>
        </div>
        <button id="mobile-navigation-toggle" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#e2d9ce] text-[#1e1d1b] lg:hidden">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <div id="mobile-navigation" hidden={!open} className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#e2d9ce] bg-[#faf8f5] px-5 pb-6 lg:hidden">
        <nav aria-label="Páginas" className="flex flex-col">
          {pages.map(([name, href]) => (
            <InternalLink key={href} href={href} onClick={close} aria-current={location === href ? "page" : undefined}
              className={`border-b border-[#e2d9ce] py-4 text-sm ${location === href ? "font-semibold text-[#B8965A] underline underline-offset-8" : "text-[#403c36] hover:text-[#B8965A]"}`}>
              {name}
            </InternalLink>
          ))}
        </nav>
        <div className="mt-5 flex gap-3">
          <a href="#agendar" onClick={schedule} className="flex min-h-12 flex-1 items-center justify-center bg-[#8C735B] text-[9px] font-semibold uppercase tracking-[.14em] text-[#FAF8F5] transition-colors hover:bg-[#755E49]">Agendar Avaliação</a>
          <a aria-label="Abrir conversa no WhatsApp" href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center border border-[#d8cfc3] text-[#8a6d4b]"><MessageCircle size={18} /></a>
        </div>
      </div>
    </header>
  );
}
