import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappLink } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp } from "@/i18n/translations";

export function FAQ() {
  const { copy, locale } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faq = copy.homeSections.faq;
  const scheduleMessage = localizedWhatsApp(locale, "default");
  return <section id="faq" data-nav-theme="light" className="bg-[#FAF8F5] py-20 md:py-28">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
      <FadeIn className="lg:sticky lg:top-28 lg:self-start"><span className="editorial-label">{faq.eyebrow}</span><h2 className="section-title mt-5 text-[#2E241C]">{faq.title}</h2><p className="mt-5 max-w-sm text-sm leading-[1.9] text-[#5C4E42]">{faq.intro}</p><a href={whatsappLink(scheduleMessage)} target="_blank" rel="noopener noreferrer" className="booking-pop mt-7 inline-flex border-b border-[#B8965A] pb-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#8C735B]">{faq.link}</a></FadeIn>
      <div className="border-t border-[#D6C7B7]">{faq.items.map(([question, answer], index) => { const open = openIndex === index; return <FadeIn key={question} delay={index * .03}><div className="border-b border-[#D6C7B7]"><h3><button type="button" id={`faq-trigger-home-${index}`} aria-expanded={open} aria-controls={`faq-panel-home-${index}`} onClick={() => setOpenIndex(open ? null : index)} className="flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8C735B]"><span className="text-lg leading-snug text-[#2E241C] md:text-xl">{question}</span><ChevronDown size={18} className={`shrink-0 text-[#8C735B] transition-transform duration-300 ${open ? "rotate-180" : ""}`}/></button></h3><div id={`faq-panel-home-${index}`} role="region" aria-labelledby={`faq-trigger-home-${index}`} hidden={!open} className="pb-5 pr-10 text-sm leading-[1.9] text-[#6E5D4E]">{answer}</div></div></FadeIn>; })}</div>
    </div>
  </section>;
}
