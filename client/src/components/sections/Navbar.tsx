import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandLogotype } from "@/components/BrandLogotype";
import { whatsappLink } from "@/config/siteConfig";

const links = [
  ["Reabilitação Oral", "#rehabilitation"],
  ["Custom Smile", "#custom-smile"],
  ["Tratamentos", "#treatments"],
  ["A Clínica", "#clinic"],
  ["Dúvidas", "#faq"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
        <a href="#hero" aria-label="Raoni Odontologia Estética — início" onClick={close} className="shrink-0"><BrandLogotype /></a>
        <div className="hidden items-center gap-6 xl:flex">{links.map(([name, href]) => <a key={href} href={href} className="shine-link whitespace-nowrap text-[9px] font-medium uppercase tracking-[.12em] text-[#5c574f] transition-colors hover:text-[#8a6d4b]">{name}</a>)}</div>
        <div className="hidden items-center gap-5 xl:flex">
          <a aria-label="WhatsApp da clínica" href={whatsappLink()} target="_blank" rel="noreferrer" className="text-[#8a6d4b] transition hover:text-[#1e1d1b]"><MessageCircle size={17} strokeWidth={1.5} /></a>
          <a href="#contact" className="inline-flex min-h-11 items-center bg-[#18181a] px-5 text-[9px] font-semibold uppercase tracking-[.14em] text-white transition-colors hover:bg-[#9e7d44]">Agendar avaliação</a>
        </div>
        <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)} className="flex h-11 w-11 items-center justify-center border border-[#e2d9ce] text-[#1e1d1b] xl:hidden">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <div id="mobile-navigation" hidden={!open} className="border-t border-[#e2d9ce] bg-[#faf8f5] px-5 pb-6 pt-2 shadow-[0_18px_28px_rgba(24,24,26,.08)] xl:hidden">
        <nav aria-label="Navegação móvel" className="flex flex-col">
          {links.map(([name, href], index) => <a key={href} href={href} onClick={close} className="border-b border-[#e2d9ce] py-4 text-sm text-[#403c36]">{`0${index + 1}`} <span className="ml-3">{name}</span></a>)}
        </nav>
        <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
          <a href="#contact" onClick={close} className="flex min-h-12 items-center justify-center bg-[#18181a] text-[9px] font-semibold uppercase tracking-[.14em] text-white">Agendar avaliação</a>
          <a aria-label="Abrir conversa no WhatsApp" href={whatsappLink()} target="_blank" rel="noreferrer" className="flex h-12 w-12 items-center justify-center border border-[#d8cfc3] text-[#8a6d4b]"><MessageCircle size={18} /></a>
        </div>
      </div>
    </header>
  );
}
