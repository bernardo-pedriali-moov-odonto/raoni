import { useState } from "react";
import { Check, ChevronRight, CircleDot, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SpecialtyHero } from "@/components/specialty/SpecialtyHero";
import { SpecialtyFAQ, SpecialtyInvestment, SpecialtyProfile } from "@/components/specialty/SpecialtyShared";
import { BeforeAfterSlider } from "@/components/specialty/BeforeAfterSlider";
import { useLocale } from "@/i18n/useLocale";
import { implantOptions, localizedWhatsApp, microcopy, specialtyEditorial } from "@/i18n/translations";
import { useSpecialtyPage } from "@/hooks/useSpecialtyPage";
import { getImplantSolutionMessage } from "@/lib/specialtyInteractions";
import { navigateTabs } from "@/lib/tabNavigation";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

export default function ImplantesPage() {
  const { locale, copy } = useLocale();
  const page = useSpecialtyPage("implantes");
  const editorial = specialtyEditorial[locale].implants;
  const labels = microcopy[locale];
  const options = implantOptions[locale];
  const [activeOption, setActiveOption] = useState(0);
  const active = options[activeOption];
  const message = active ? getImplantSolutionMessage(active.id, locale) : localizedWhatsApp(locale, "lpImplantes");
  return <main className="specialty-page min-h-[100dvh] overflow-x-clip bg-[#FAF8F5] text-[#2E241C]">
    <SpecialtyHero specialty="implantes" message={message}/>
    {siteConfig.showImplantesCases && (
      <section id="resultados" className="scroll-mt-20 border-b border-[#E8DDD1] bg-[#FAF8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="specialty-label text-[#8C735B]">{editorial.caseEyebrow}</p>
            <h2 className="specialty-serif mt-4 text-4xl leading-[.98] text-[#2E241C] sm:text-5xl lg:text-6xl">{editorial.caseTitle}</h2>
            <p className="mt-4 text-sm leading-[1.85] text-[#5C4E42]">{editorial.caseIntro}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {siteConfig.specialtyAssets.implantes.cases.map((item, index) => (
              <BeforeAfterSlider
                key={item.id}
                item={{ ...item, title: labels.implantCaseTitles[index] ?? item.title }}
              />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-[11px] leading-relaxed text-[#6E5D4E]">
            {editorial.caseEthics}
          </p>
        </div>
      </section>
    )}
    <section id="solucoes" className="scroll-mt-20 bg-[#F3ECE4] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="max-w-3xl"><p className="specialty-label text-[#8C735B]">{copy.solution.eyebrow}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.94] text-[#2E241C] sm:text-6xl">{page.identifyTitle}</h2><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#5C4E42]">{page.identifyIntro}</p></div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
          <div role="tablist" aria-label={copy.solution.tabLabel} aria-orientation="vertical" className="flex flex-col border-t border-[#D6C7B7]">
            {options.map((option, index) => <button key={option.id} id={`solution-tab-${option.id}`} type="button" role="tab" aria-controls={`solution-panel-${option.id}`} aria-selected={activeOption === index} tabIndex={activeOption === index ? 0 : -1} onClick={() => setActiveOption(index)} onKeyDown={event => navigateTabs(event, index, options.length, next => setActiveOption(next))} className={`flex min-h-[68px] items-center justify-between gap-3 border-b border-[#D6C7B7] px-3 text-left text-[11px] font-medium transition-colors ${activeOption === index ? "text-[#8C735B]" : "text-[#6E5D4E] hover:text-[#2E241C]"}`}><span><span aria-hidden="true" className="mr-4 specialty-serif text-lg italic">0{index + 1}</span>{option.label}</span><ChevronRight size={15}/></button>)}
          </div>
          {active && <article id={`solution-panel-${active.id}`} role="tabpanel" aria-labelledby={`solution-tab-${active.id}`} className="border border-[#D6C7B7] bg-[#FAF8F5] p-6 sm:p-9"><p className="specialty-label text-[#8C735B]">{copy.solution.clinical}</p><h3 className="specialty-serif mt-3 text-4xl leading-none text-[#2E241C] sm:text-5xl">{active.label}</h3><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#5C4E42]">{active.description}</p><div className="mt-7 grid gap-5 border-t border-[#D6C7B7] pt-6 sm:grid-cols-2"><div><p className="specialty-label text-[#8C735B]">{copy.solution.forWhom}</p><p className="mt-3 text-xs leading-[1.85] text-[#5C4E42]">{active.indication}</p></div><div><p className="specialty-label text-[#8C735B]">{copy.solution.stages}</p><p className="mt-3 text-xs leading-[1.85] text-[#5C4E42]">{active.stages}</p></div></div><p className="mt-6 flex items-start gap-2 border-t border-[#D6C7B7] pt-5 text-[10px] leading-relaxed text-[#6E5D4E]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#8C735B]"/>{copy.solution.caution}</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="booking-pop mt-7 inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#8C735B] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-white">{copy.whatsapp}<ChevronRight size={14}/></a></article>}
        </div>
      </div>
    </section>

    <section className="bg-[#8C735B] py-16 text-[#FAF8F5] sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="specialty-label text-[#F0DDB9]">{editorial.compareEyebrow}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.94] text-[#FAF8F5] sm:text-6xl">{editorial.compareTitle}</h2></div><p className="max-w-xl text-sm leading-[1.9] text-[#F0E8DF]">{editorial.compareIntro}</p></div>
        <div className="mt-10 grid border border-white/25 lg:grid-cols-[1fr_1fr_1.05fr]">
          <div className="border-b border-white/25 p-5 sm:p-7 lg:border-b-0 lg:border-r"><h3 className="text-2xl text-[#F3ECE4]">{editorial.traditionalTitle}</h3><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#E1D2C2]">{editorial.traditionalSubtitle}</p><ul className="mt-6 space-y-4">{editorial.traditional.map(text => <li key={text} className="flex gap-3 text-xs leading-relaxed text-[#F0E8DF]"><CircleDot size={14} className="mt-0.5 shrink-0 text-[#E2D3C3]"/>{text}</li>)}</ul></div>
          <div className="border-b border-white/25 bg-[#755E49] p-5 sm:p-7 lg:border-b-0 lg:border-r"><h3 className="text-2xl text-white">{editorial.integratedTitle}</h3><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#F0DDB9]">{editorial.integratedSubtitle}</p><ul className="mt-6 space-y-4">{editorial.integrated.map(text => <li key={text} className="flex gap-3 text-xs leading-relaxed text-white/90"><Check size={14} className="mt-0.5 shrink-0 text-[#F0DDB9]"/>{text}</li>)}</ul></div>
          <img src="/images/implantes-laboratorio.jpg" alt={labels.implantLabAlt} loading="lazy" className="min-h-[310px] w-full object-cover"/>
        </div><p className="mt-4 max-w-3xl text-[10px] leading-relaxed text-[#F0E8DF]">{editorial.compareNote} {copy.investmentNotice}</p>
      </div>
    </section>

    <section className="bg-[#F3ECE4] py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="grid gap-7 md:grid-cols-[.25fr_1fr] md:items-center"><div className="flex h-14 w-14 items-center justify-center border border-[#B8965A] text-[#8C735B]"><ShieldCheck size={24} strokeWidth={1.25}/></div><div><p className="specialty-label text-[#8C735B]">{editorial.comfortEyebrow}</p><h2 className="specialty-serif mt-3 text-4xl text-[#2E241C] sm:text-5xl">{editorial.comfortTitle}</h2><p className="mt-3 max-w-3xl text-sm leading-[1.9] text-[#5C4E42]">{editorial.comfortText}</p></div></div>
        <ol className="mt-10 grid gap-5 border-t border-[#D6C7B7] pt-7 sm:grid-cols-2 lg:grid-cols-4">{page.steps.map(([title, text], index) => <li key={title}><span className="specialty-serif text-3xl text-[#B8965A]">0{index + 1}</span><h3 className="mt-3 text-2xl leading-tight text-[#2E241C]">{title}</h3><p className="mt-3 text-xs leading-relaxed text-[#5C4E42]">{text}</p></li>)}</ol>
      </div>
    </section>
    <SpecialtyProfile specialty="implantes" message={message}/>
    <SpecialtyInvestment specialty="implantes"/>
    <SpecialtyFAQ specialty="implantes"/>
    <ClinicVideo/><Contact pageOrigin="implantes" initialInterest={page.interest} whatsappMessage={message}/><Footer/><FloatingWhatsApp message={message}/>
  </main>;
}
