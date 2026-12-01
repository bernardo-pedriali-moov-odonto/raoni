import { useState } from "react";
import { ArrowRight, Camera, ChevronDown, MoveRight, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SpecialtyHero } from "@/components/specialty/SpecialtyHero";
import { SpecialtyProfile, SpecialtyInvestment } from "@/components/specialty/SpecialtyShared";
import { BeforeAfterSlider } from "@/components/specialty/BeforeAfterSlider";
import { TeamPortrait } from "@/components/TeamPortrait";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp, microcopy, specialtyEditorial } from "@/i18n/translations";
import { useSpecialtyPage } from "@/hooks/useSpecialtyPage";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

export default function LentesPage() {
  const { locale, copy } = useLocale();
  const page = useSpecialtyPage("lentes");
  const editorial = specialtyEditorial[locale].lenses;
  const labels = microcopy[locale];
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const message = localizedWhatsApp(locale, "lpLentes");
  return <main className="specialty-page min-h-[100dvh] overflow-x-clip bg-[#FAF8F5] text-[#2E241C]">
    <SpecialtyHero specialty="lentes" message={message}/>
    {siteConfig.showLentesCases && (
      <section id="resultados" className="scroll-mt-20 border-b border-[#E8DDD1] bg-[#FAF8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="specialty-label text-[#8C735B]">{editorial.caseEyebrow}</p>
            <h2 className="specialty-serif mt-4 text-4xl leading-[.98] text-[#2E241C] sm:text-5xl lg:text-6xl">{editorial.caseTitle}</h2>
            <p className="mt-4 text-sm leading-[1.85] text-[#5C4E42]">{editorial.caseIntro}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {siteConfig.specialtyAssets.lentes.cases.map((item, index) => (
              <BeforeAfterSlider
                key={item.id}
                item={{ ...item, title: labels.lentesCaseTitles[index] ?? item.title }}
              />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-[11px] leading-relaxed text-[#6E5D4E]">
            {editorial.caseEthics}
          </p>
        </div>
      </section>
    )}
    <section className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <p className="specialty-label text-[#8C735B]">{page.section}</p><h2 className="specialty-serif mt-4 max-w-3xl text-5xl leading-[.98] text-[#2E241C] sm:text-6xl">{page.identifyTitle}</h2>
        <p className="mt-6 max-w-4xl text-sm leading-[1.95] text-[#5C4E42]">{page.longIntro}</p>
        <div className="mt-10 grid gap-5 border-t border-[#D6C7B7] pt-6 sm:grid-cols-3">{page.cards.map(([title, text], index) => <article key={title} className="pr-4"><span className="specialty-serif text-2xl italic text-[#B8965A]">0{index + 1}</span><h3 className="mt-3 text-2xl leading-tight text-[#2E241C]">{title}</h3><p className="mt-3 text-xs leading-[1.9] text-[#5C4E42]">{text}</p></article>)}</div>
      </div>
    </section>
    <section id="anatomia" className="scroll-mt-20 bg-[#F3ECE4] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-16">
        <div><div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E8DDD1]"><img src="/images/lentes-detalhe-ceramica.jpg" alt={labels.lensesImageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover"/></div><p className="mt-3 flex items-center gap-2 text-[9px] uppercase tracking-[.16em] text-[#6E5D4E]"><Camera size={13} strokeWidth={1.3}/>{editorial.anatomyEyebrow}</p></div>
        <div><p className="specialty-label text-[#8C735B]">{editorial.anatomyEyebrow}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.94] text-[#2E241C] sm:text-6xl">{editorial.anatomyTitle}</h2><p className="mt-5 text-sm leading-[1.9] text-[#5C4E42]">{editorial.anatomyIntro}</p>
          <div className="mt-7 border-t border-[#D6C7B7]">{editorial.anatomy.map(([title, text], index) => <article key={title} className="grid gap-3 border-b border-[#D6C7B7] py-5 sm:grid-cols-[46px_1fr] sm:gap-4"><span className="specialty-serif text-2xl italic text-[#B8965A]">0{index + 1}</span><div><h3 className="text-2xl leading-none text-[#2E241C]">{title}</h3><p className="mt-2 max-w-lg text-xs leading-[1.85] text-[#5C4E42]">{text}</p></div></article>)}</div>
          <p className="mt-5 text-[10px] uppercase tracking-[.13em] text-[#8C735B]">{editorial.principleEyebrow} · {labels.customSmile}</p>
        </div>
      </div>
    </section>
    <section className="overflow-hidden border-y border-[#D6C7B7] bg-[#E8DDD1] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-16">
        <div className="relative"><span aria-hidden="true" className="absolute -left-3 -top-10 specialty-serif text-8xl leading-none text-[#C8B79E]/70 sm:-left-10 sm:text-[180px]">“</span><div className="relative z-10"><p className="specialty-label text-[#8C735B]">{editorial.principleEyebrow}</p><blockquote className="mt-5 max-w-[570px] specialty-serif text-4xl leading-[1.05] text-[#38332B] sm:text-6xl">“{editorial.principle}”</blockquote><p className="mt-5 max-w-md text-xs leading-[1.9] text-[#5C4E42]">{editorial.principleText}</p></div></div>
        <div className="grid items-center gap-8 sm:grid-cols-[.7fr_1.3fr]"><div className="mx-auto w-full max-w-[250px]"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials}/></div><div className="border-l border-[#C9BBA7] pl-6 sm:pl-9"><p className="specialty-label text-[#8C735B]">{copy.clinicianLabel}</p><h2 className="specialty-serif mt-4 text-4xl leading-[.95] text-[#2E241C] sm:text-5xl">{page.shortName}</h2><p className="mt-3 text-[9px] uppercase tracking-[.15em] text-[#8C735B]">{page.cro}</p><p className="mt-5 text-xs leading-[1.9] text-[#5C4E42]">{page.darkText}</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="booking-pop mt-6 inline-flex items-center gap-3 border-b border-[#B8965A] pb-2 text-[9px] font-semibold uppercase tracking-[.15em] text-[#755E49]">{copy.schedule}<MoveRight size={14}/></a></div></div>
      </div>
    </section>
    <section className="bg-[#FAF8F5] py-16 sm:py-24"><div className="mx-auto grid max-w-[1280px] gap-9 px-5 sm:px-10 md:grid-cols-[.65fr_1.35fr] md:items-center"><div><p className="specialty-label text-[#8C735B]">{editorial.processEyebrow}</p><h2 className="specialty-serif mt-4 text-4xl leading-none text-[#2E241C] sm:text-5xl">{editorial.processTitle}</h2><p className="mt-4 text-xs leading-[1.9] text-[#5C4E42]">{page.identifyIntro}</p></div><div className="grid gap-4 sm:grid-cols-2">{page.steps.map(([title, text], index) => <article key={title} className="border-t border-[#D6C7B7] py-4"><p className="specialty-serif text-2xl italic text-[#B8965A]">0{index + 1}</p><h3 className="mt-1 text-2xl leading-tight text-[#2E241C]">{title}</h3><p className="mt-2 text-xs leading-[1.8] text-[#5C4E42]">{text}</p></article>)}</div></div></section>
    <SpecialtyInvestment specialty="lentes"/>
    <section className="bg-[#FAF8F5] py-16 sm:py-24"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16"><div><p className="specialty-label text-[#8C735B]">{copy.faqIntro}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.95] text-[#2E241C]">{copy.faqNote}</h2><p className="mt-5 text-xs leading-[1.9] text-[#5C4E42]">{editorial.ethics}</p></div><div className="border-t border-[#D6C7B7]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#D6C7B7]"><h3><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span className="text-xl leading-tight text-[#2E241C]">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#8C735B] transition-transform ${openFaq === index ? "rotate-180" : ""}`}/></button></h3>{openFaq === index && <p className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#5C4E42]">{answer}</p>}</div>)}</div></div></section>
    <ClinicVideo/><Contact pageOrigin="lentes" initialInterest={page.interest} whatsappMessage={message}/><Footer/><FloatingWhatsApp message={message}/>
  </main>;
}
