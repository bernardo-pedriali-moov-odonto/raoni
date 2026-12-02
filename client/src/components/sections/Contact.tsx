import { ArrowRight, Instagram, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon as SiWhatsapp } from "@/components/WhatsAppIcon";
import { FadeIn } from "@/components/FadeIn";
import { LocationView } from "@/components/LocationView";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import type { LeadPageOrigin } from "@shared/leads";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp } from "@/i18n/translations";

type ContactProps = { pageOrigin?: LeadPageOrigin; initialInterest?: string; whatsappMessage?: string };
export function Contact({ pageOrigin = "home", whatsappMessage }: ContactProps) {
  const { copy, locale } = useLocale();
  const message = whatsappMessage || localizedWhatsApp(locale, "default");
  return <section id="agendar" data-page-origin={pageOrigin} data-nav-theme="light" className="scroll-mt-[var(--header-height)] bg-[#F3ECE4] py-20 md:py-28">
    <span id="contact" aria-hidden="true" className="block scroll-mt-[var(--header-height)]"/>
    <div className="site-container">
      <div className="mb-10 max-w-3xl"><span className="editorial-label">{copy.contactEyebrow}</span><h2 className="section-title mt-5 text-[#2E241C]">{copy.contactTitle}</h2><p className="mt-5 text-sm leading-[1.9] text-[#5C4E42]">{copy.contactText}</p></div>
      <div className="mb-7 flex items-start gap-4 border-l-2 border-[#B8965A] bg-[#FAF8F5] px-5 py-4 text-xs leading-[1.8] text-[#5C4E42]"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#B8965A]"/><p>{copy.international}</p></div>
      <div className="grid items-stretch gap-5 lg:grid-cols-2">
        <FadeIn className="h-full"><div className="flex h-full flex-col justify-center rounded-2xl border border-[#D6C7B7] bg-[#FAF8F5] p-6 sm:p-10">
          <SiWhatsapp size={30} aria-hidden="true" className="text-[#8C735B]"/>
          <p className="mt-7 text-[9px] font-semibold uppercase tracking-[.2em] text-[#8C735B]">{copy.contactDirect}</p><h3 className="display-serif mt-4 text-4xl leading-tight text-[#2E241C]">{copy.contactHeading}</h3><p className="mt-5 max-w-md text-sm leading-[1.9] text-[#5C4E42]">{copy.contactDetail}</p>
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="booking-pop mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#8C735B] px-5 text-[10px] font-semibold uppercase tracking-[.12em] text-[#FAF8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B]"><SiWhatsapp size={18} aria-hidden="true"/>{copy.whatsapp}<ArrowRight size={15} aria-hidden="true"/></a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-14 w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-[#D6C7B7] px-4 text-xs text-[#5C4E42] transition-colors hover:bg-[#F3ECE4]"><Instagram size={17} aria-hidden="true"/><span>{siteConfig.instagramHandle}</span></a>
          <a href={`tel:+${siteConfig.whatsappNumber}`} aria-label={`${copy.phoneAria}: ${siteConfig.whatsappDisplay}`} className="mt-6 inline-flex items-center justify-center gap-3 text-sm text-[#5C4E42]"><Phone size={15} aria-hidden="true"/>{siteConfig.whatsappDisplay}</a>
          <p className="mt-6 border-t border-[#D6C7B7] pt-4 text-[10px] leading-[1.8] text-[#5C4E42]">{copy.privateCare}</p>
        </div></FadeIn>
        <FadeIn direction="left" className="h-full"><div id="location" className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-[#D6C7B7] bg-[#FAF8F5]">
          <div className="p-6 sm:p-8"><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#8C735B]">{copy.visit}</p><h3 className="display-serif mt-3 text-3xl text-[#2E241C]">{copy.addressTitle}</h3><div className="mt-5 flex items-start gap-3 text-xs leading-[1.85] text-[#5C4E42]"><MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#8C735B]"/><address className="not-italic">{siteConfig.address.street}<br/>{siteConfig.address.neighborhood}<br/>{siteConfig.address.cityState} · {siteConfig.address.zipCode}</address></div></div>
          <LocationView/>
        </div></FadeIn>
      </div>
    </div>
  </section>;
}
