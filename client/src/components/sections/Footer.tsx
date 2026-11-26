import * as Dialog from "@radix-ui/react-dialog";
import { Instagram, MessageCircle, X } from "lucide-react";
import { BrandLogotype } from "@/components/BrandLogotype";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

const navLinks = [
  ["Reabilitação oral", "/#rehabilitation"],
  ["Custom Smile", "/#custom-smile"],
  ["Tratamentos", "/#treatments"],
  ["A clínica", "/#clinic"],
  ["Dúvidas", "/#faq"],
];

export function Footer() {
  return (
    <footer id="privacy" data-nav-theme="light" className="border-t border-[#D6C7B7] bg-[#E5D9CC] text-[#2E241C]">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 border-b border-[#D6C7B7] pb-12 md:grid-cols-[1.1fr_.75fr_.85fr] md:gap-16">
          <div>
            <a href="/" aria-label="Raoni Odontologia Estética — início" className="inline-flex"><BrandLogotype /></a>
            <p className="mt-6 max-w-sm text-xs leading-[1.9] text-[#5C4E42]">Odontologia estética e reabilitação oral com planejamento claro, cuidado próximo e integração clínica com o laboratório Custom Smile.</p>
            <p className="mt-4 max-w-sm text-xs leading-[1.8] text-[#5C4E42]">{siteConfig.address.street}<br />{siteConfig.address.neighborhood}, {siteConfig.address.cityState}</p>
          </div>
          <div>
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#8C735B]">NAVEGAÇÃO</p>
            <nav aria-label="Navegação do rodapé" className="flex flex-col items-start gap-3">{navLinks.map(([label, href]) => <a key={href} href={href} className="text-xs text-[#5C4E42] transition-colors hover:text-[#8C735B]">{label}</a>)}</nav>
          </div>
          <div>
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#8C735B]">FALE COM A EQUIPE</p>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mb-4 flex items-center gap-3 text-xs text-[#5C4E42] hover:text-[#8C735B]"><MessageCircle size={15} /> WhatsApp {siteConfig.whatsappDisplay}</a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xs text-[#5C4E42] hover:text-[#8C735B]"><Instagram size={15} /> {siteConfig.instagramHandle}</a>
          </div>
        </div>
        <div className="flex flex-col gap-5 py-6 text-[10px] text-[#6E5D4E] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Raoni Odontologia Estética. Todos os direitos reservados.</p>
          <p>Responsável técnico: {siteConfig.technicalResponsible.name} · {siteConfig.technicalResponsible.cro}</p>
          <Dialog.Root>
            <Dialog.Trigger className="w-fit text-left underline underline-offset-4 decoration-[#8C735B]/40 transition hover:text-[#8C735B]">Privacidade e contato</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#2E241C]/55 backdrop-blur-sm" />
              <Dialog.Content aria-describedby={undefined} className="fixed left-1/2 top-1/2 z-[91] max-h-[85vh] w-[calc(100%_-_2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[#e2d9ce] bg-[#faf8f5] p-7 text-[#1e1d1b] shadow-2xl md:p-10">
                <div className="flex items-start justify-between gap-6"><div><p className="editorial-label">PRIVACIDADE E CONTATO</p><Dialog.Title className="mt-3 display-serif text-4xl">Fale diretamente com a equipe.</Dialog.Title></div><Dialog.Close aria-label="Fechar informações de privacidade" className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#D6C7B7] hover:bg-[#f2ede6]"><X size={17} /></Dialog.Close></div>
                <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[#5C4E42]">
                  <p>Para conversar sobre uma avaliação, utilize o WhatsApp da clínica. O contato é iniciado diretamente por você com a equipe Raoni.</p>
                  <p>Parâmetros de origem da visita podem ser armazenados durante a sessão para atribuição do contato e compreensão de como a pessoa chegou ao site.</p>
                  <p>Este site não oferece orientação odontológica por meio de mensagens. A avaliação clínica acontece em consulta.</p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </footer>
  );
}
