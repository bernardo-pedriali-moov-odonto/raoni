import * as Dialog from "@radix-ui/react-dialog";
import { Instagram, MessageCircle, X } from "lucide-react";
import { BrandLogotype } from "@/components/BrandLogotype";
import { InternalLink } from "@/components/InternalLink";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp, microcopy } from "@/i18n/translations";

export function Footer() {
  const { copy, locale, pathFor } = useLocale();
  const links = [
    [copy.nav.home, `${pathFor("home")}#hero`], ["Custom Smile", `${pathFor("home")}#custom-smile`],
    [copy.treatments.eyebrow, `${pathFor("home")}#treatments`], [copy.gallery.eyebrow, `${pathFor("home")}#clinic`],
    [copy.faqIntro, `${pathFor("home")}#faq`],
  ];
  const homeWhatsApp = localizedWhatsApp(locale, "default");
  return <footer id="privacy" data-nav-theme="light" className="border-t border-[#D6C7B7] bg-[#E8DDD1] text-[#2E241C]">
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 md:px-10 md:pt-18">
      <div className="grid gap-10 border-b border-[#D6C7B7] pb-10 md:grid-cols-[1.1fr_.75fr_.85fr] md:gap-16">
        <div><InternalLink href={pathFor("home")} aria-label={`${siteConfig.brandName} — ${copy.nav.home}`} className="inline-flex"><BrandLogotype/></InternalLink><p className="mt-5 max-w-sm text-xs leading-[1.9] text-[#5C4E42]">{copy.footerBlurb}</p><p className="mt-4 max-w-sm text-xs leading-[1.8] text-[#5C4E42]">{siteConfig.address.street}<br/>{siteConfig.address.neighborhood}, {siteConfig.address.cityState}</p></div>
        <div><p className="mb-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#8C735B]">{copy.footerNav}</p><nav aria-label={copy.footerNav} className="flex flex-col items-start gap-3">{links.map(([label, href]) => <InternalLink key={href} href={href} className="text-xs text-[#5C4E42] transition-colors hover:text-[#8C735B]">{label}</InternalLink>)}</nav></div>
        <div><p className="mb-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#8C735B]">{copy.footerContact}</p><a href={whatsappLink(homeWhatsApp)} target="_blank" rel="noreferrer" className="mb-4 flex items-center gap-3 text-xs text-[#5C4E42] hover:text-[#8C735B]"><MessageCircle size={15}/>{copy.whatsapp} {siteConfig.whatsappDisplay}</a><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xs text-[#5C4E42] hover:text-[#8C735B]"><Instagram size={15}/>{siteConfig.instagramHandle}</a></div>
      </div>
      <div className="flex flex-col gap-4 py-6 text-[10px] text-[#6E5D4E] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Raoni Odontologia Estética. {copy.copyright}</p>
        <p>{microcopy[locale].responsibleTitle}: {siteConfig.technicalResponsible.name} · {siteConfig.technicalResponsible.cro}</p>
        <Dialog.Root><Dialog.Trigger className="w-fit text-left underline underline-offset-4 decoration-[#8C735B]/40 transition hover:text-[#8C735B]">{copy.privacy}</Dialog.Trigger><Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#2E241C]/55 backdrop-blur-sm"/>
          <Dialog.Content aria-describedby={undefined} className="fixed left-1/2 top-1/2 z-[91] max-h-[85vh] w-[calc(100%_-_2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[#D6C7B7] bg-[#FAF8F5] p-7 text-[#2E241C] shadow-2xl md:p-10">
            <div className="flex items-start justify-between gap-6"><div><p className="editorial-label">{copy.privacy}</p><Dialog.Title className="mt-3 display-serif text-4xl">{copy.privacyTitle}</Dialog.Title></div><Dialog.Close aria-label={copy.close} className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#D6C7B7] hover:bg-[#F3ECE4]"><X size={17}/></Dialog.Close></div>
            <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[#5C4E42]">{copy.privacyBody.map(text => <p key={text}>{text}</p>)}</div>
          </Dialog.Content>
        </Dialog.Portal></Dialog.Root>
      </div>
    </div>
  </footer>;
}
