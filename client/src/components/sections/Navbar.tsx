import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { BrandLogotype } from "@/components/BrandLogotype";
import { whatsappLink } from "@/config/siteConfig";
import { InternalLink } from "@/components/InternalLink";

const links = [
  ["Custom Smile", "/#custom-smile"],
  ["A Clínica", "/#clinic"],
  ["Dúvidas", "/#faq"],
];
const treatments = [
  ["Reabilitação Oral (Início)", "/#rehabilitation"],
  ["Implantes Dentários", "/implantes"],
  ["Lentes de Contato Dental", "/lentes"],
  ["Clínico Geral", "/clinico-geral"],
];

export function Navbar({ whatsappMessage }: { whatsappMessage?: string } = {}) {
  const [open, setOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!treatmentsOpen) return;
    const outside = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setTreatmentsOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setTreatmentsOpen(false);
      dropdownRef.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [treatmentsOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${scrolled ? "border-[#e2d9ce] bg-[#faf8f5]/95 shadow-[0_6px_24px_rgba(24,24,26,.05)] backdrop-blur-md" : "border-[#e2d9ce]/70 bg-[#faf8f5]/85 backdrop-blur-md"}`}>
      <nav aria-label="Navegação principal" className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <InternalLink href="/" aria-label="Raoni Odontologia Estética — início" onClick={close} className="shrink-0"><BrandLogotype /></InternalLink>
        <div className="hidden items-center gap-6 xl:flex">
          <div ref={dropdownRef} className="relative" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setTreatmentsOpen(false);
          }}>
            <button type="button" aria-controls="desktop-treatments" aria-expanded={treatmentsOpen} onClick={() => setTreatmentsOpen((value) => !value)} className="shine-link inline-flex items-center gap-1 whitespace-nowrap text-[9px] font-medium uppercase tracking-[.12em] text-[#5c574f] hover:text-[#8a6d4b]">Tratamentos <ChevronDown size={12} /></button>
            {treatmentsOpen && <div id="desktop-treatments" className="absolute left-0 top-full z-50 w-60 border border-[#e2d9ce] bg-[#faf8f5] py-2 shadow-[0_14px_30px_rgba(24,24,26,.12)]">{treatments.map(([name, href]) => <InternalLink key={href} href={href} onClick={() => setTreatmentsOpen(false)} className="block px-4 py-3 text-[11px] text-[#5c574f] hover:bg-[#f2ede6] hover:text-[#8a6d4b]">{name}</InternalLink>)}</div>}
          </div>
          {links.map(([name, href]) => <InternalLink key={href} href={href} className="shine-link whitespace-nowrap text-[9px] font-medium uppercase tracking-[.12em] text-[#5c574f] transition-colors hover:text-[#8a6d4b]">{name}</InternalLink>)}
        </div>
        <div className="hidden items-center gap-5 xl:flex">
          <a aria-label="WhatsApp da clínica" href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer" className="text-[#8a6d4b] transition hover:text-[#1e1d1b]"><MessageCircle size={17} strokeWidth={1.5} /></a>
          <a href="#contact" className="inline-flex min-h-11 items-center bg-[#18181a] px-5 text-[9px] font-semibold uppercase tracking-[.14em] text-white transition-colors hover:bg-[#9e7d44]">Agendar avaliação</a>
        </div>
        <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)} className="flex h-11 w-11 items-center justify-center border border-[#e2d9ce] text-[#1e1d1b] xl:hidden">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <div id="mobile-navigation" hidden={!open} className="border-t border-[#e2d9ce] bg-[#faf8f5] px-5 pb-6 pt-2 shadow-[0_18px_28px_rgba(24,24,26,.08)] xl:hidden">
        <nav aria-label="Navegação móvel" className="flex flex-col">
          <button type="button" aria-expanded={mobileTreatmentsOpen} onClick={() => setMobileTreatmentsOpen((value) => !value)} className="flex items-center justify-between border-b border-[#e2d9ce] py-4 text-left text-sm text-[#403c36]">01 <span className="ml-3 mr-auto">Tratamentos</span><ChevronDown size={16} className={mobileTreatmentsOpen ? "rotate-180" : ""} /></button>
          {mobileTreatmentsOpen && <div className="border-b border-[#e2d9ce] bg-[#f2ede6] pl-8">{treatments.map(([name, href]) => <InternalLink key={href} href={href} onClick={close} className="block py-3 text-xs text-[#5c574f]">{name}</InternalLink>)}</div>}
          {links.map(([name, href], index) => <InternalLink key={href} href={href} onClick={close} className="border-b border-[#e2d9ce] py-4 text-sm text-[#403c36]">{`0${index + 2}`} <span className="ml-3">{name}</span></InternalLink>)}
        </nav>
        <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
          <a href="#contact" onClick={close} className="flex min-h-12 items-center justify-center bg-[#18181a] text-[9px] font-semibold uppercase tracking-[.14em] text-white">Agendar avaliação</a>
          <a aria-label="Abrir conversa no WhatsApp" href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center border border-[#d8cfc3] text-[#8a6d4b]"><MessageCircle size={18} /></a>
        </div>
      </div>
    </header>
  );
}
