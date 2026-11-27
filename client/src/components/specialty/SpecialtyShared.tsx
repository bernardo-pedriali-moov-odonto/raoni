import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { TeamPortrait } from "@/components/TeamPortrait";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";
import { whatsappLink } from "@/config/siteConfig";

type Slug = "clinico-geral" | "lentes" | "implantes";
export function SpecialtyProfile({ specialty, message }: { specialty: Slug; message: string }) {
  const { copy } = useLocale(); const page = copy.specialty[specialty];
  return <section className="bg-[#8C735B] py-14 text-[#FAF8F5] sm:py-20"><div className="mx-auto grid max-w-[1280px] gap-8 px-5 sm:px-10 md:grid-cols-[.75fr_1.25fr] md:items-center"><div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-xl bg-[#F3ECE4] p-2"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials}/></div><div><p className="specialty-label text-[#F0DDB9]">{copy.clinicianLabel}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.95] text-white sm:text-6xl">{page.shortName}</h2><p className="mt-3 text-[10px] uppercase tracking-[.15em] text-[#F0DDB9]">{page.cro} · {page.role}</p><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-white/90">{page.darkText}</p><p className="mt-4 text-[10px] leading-relaxed text-white/80">{copy.privateCare}</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="booking-pop mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F3ECE4] px-6 text-[9px] font-semibold uppercase tracking-[.14em] text-[#755E49]">{copy.schedule}<ArrowRight size={14}/></a></div></div></section>;
}
export function SpecialtyInvestment({ specialty }: { specialty: Slug }) {
  const { locale, copy } = useLocale(); const page = copy.specialty[specialty]; const labels = microcopy[locale];
  return <section className="bg-[#F3ECE4] py-14 sm:py-20"><div className="mx-auto grid max-w-[1200px] gap-7 rounded-3xl border border-[#D6C7B7] bg-[#FAF8F5] p-6 sm:p-10 md:grid-cols-[.8fr_1.2fr]"><div><p className="specialty-label text-[#8C735B]">{labels.investmentEyebrow}</p><h2 className="specialty-serif mt-4 text-4xl leading-none text-[#2E241C]">{page.investmentTitle}</h2></div><div><p className="text-sm leading-[1.95] text-[#5C4E42]">{page.investmentText}</p><p className="mt-4 text-[10px] leading-relaxed text-[#6E5D4E]">{copy.investmentNotice}</p></div></div></section>;
}
export function SpecialtyFAQ({ specialty }: { specialty: Slug }) {
  const { copy } = useLocale(); const page = copy.specialty[specialty]; const [open, setOpen] = useState<number | null>(0);
  return <section className="bg-[#FAF8F5] py-16 sm:py-24"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16"><div><p className="specialty-label text-[#8C735B]">{copy.faqIntro}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.95] text-[#2E241C]">{copy.faqNote}</h2></div><div className="border-t border-[#D6C7B7]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#D6C7B7]"><h3><button type="button" aria-expanded={open === index} aria-controls={`faq-panel-${specialty}-${index}`} onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8C735B]"><span className="text-lg leading-tight text-[#2E241C] sm:text-xl">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#8C735B] transition-transform ${open === index ? "rotate-180" : ""}`}/></button></h3>{open === index && <p id={`faq-panel-${specialty}-${index}`} className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#5C4E42]">{answer}</p>}</div>)}</div></div></section>;
}
export function SpecialtyClosing({ specialty, message }: { specialty: Slug; message: string }) {
  const { copy } = useLocale();
  return <><ClinicVideo/><Contact pageOrigin={specialty} initialInterest={copy.specialty[specialty].interest} whatsappMessage={message}/><Footer/><FloatingWhatsApp message={message}/></>;
}
