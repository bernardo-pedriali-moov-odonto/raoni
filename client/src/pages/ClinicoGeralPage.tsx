import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SpecialtyHero } from "@/components/specialty/SpecialtyHero";
import { SpecialtyFAQ, SpecialtyInvestment, SpecialtyProfile } from "@/components/specialty/SpecialtyShared";
import { useLocale } from "@/i18n/useLocale";
import { specialtyEditorial, localizedWhatsApp } from "@/i18n/translations";
import { useSpecialtyPage } from "@/hooks/useSpecialtyPage";
import { getTriageMessage } from "@/lib/specialtyInteractions";
import { whatsappLink } from "@/config/siteConfig";

export default function ClinicoGeralPage() {
  const { locale, copy } = useLocale();
  const page = useSpecialtyPage("clinico-geral");
  const editorial = specialtyEditorial[locale].clinical;
  const [selectedReasonIndexes, setSelectedReasonIndexes] = useState<number[]>([]);
  const [openStep, setOpenStep] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const journeyRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start 70%", "end 70%"] });
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: .001 });
  const reasons = selectedReasonIndexes.map(index => copy.triage.reasons[index]).filter(Boolean);
  const message = reasons.length ? getTriageMessage(reasons, locale) : localizedWhatsApp(locale, "lpClinicoGeral");
  useEffect(() => {
    const section = journeyRef.current; if (!section) return;
    let frame: number | null = null; let active = 0;
    const update = () => {
      frame = null; const center = window.innerHeight / 2;
      const nodes = Array.from(section.querySelectorAll<HTMLElement>("[data-journey-index]")).map(node => node.querySelector<HTMLElement>("button > span")!);
      let nearest = active; let distance = Number.POSITIVE_INFINITY;
      nodes.forEach((node, index) => { const rect = node.getBoundingClientRect(); const next = Math.abs(rect.top + rect.height / 2 - center); if (next < distance) { distance = next; nearest = index; } });
      if (nearest !== active) { active = nearest; setActiveStep(nearest); }
    };
    const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule); schedule();
    return () => { if (frame !== null) cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  const toggleReason = (index: number) => setSelectedReasonIndexes(current => current.includes(index) ? current.filter(item => item !== index) : [...current, index]);
  return <main className="specialty-page min-h-[100dvh] overflow-x-clip bg-[#FAF8F5] text-[#2E241C]">
    <SpecialtyHero specialty="clinico-geral" message={message}/>
    <section className="bg-[#FAF8F5] py-16 sm:py-24"><div className="mx-auto max-w-[1280px] px-5 sm:px-10">
      <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
        <div><p className="specialty-label text-[#8C735B]">{editorial.careEyebrow}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.94] text-[#2E241C] sm:text-6xl">{editorial.careTitle}</h2><p className="mt-5 text-sm leading-[1.9] text-[#5C4E42]">{editorial.careIntro}</p></div>
        <div className="rounded-2xl border border-[#D6C7B7] bg-[#F3ECE4] p-6 sm:p-8"><div className="space-y-4">{editorial.notes.map(note => <p key={note} className="flex gap-3 text-xs leading-[1.85] text-[#5C4E42]"><Check size={16} className="mt-0.5 shrink-0 text-[#8C735B]"/>{note}</p>)}</div></div>
      </div>
      <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{page.cards.map(([title, body], index) => <article key={title} className="border-t border-[#B8965A] bg-[#F3ECE4] p-5 sm:p-6"><span className="specialty-serif text-2xl italic text-[#B8965A]">0{index + 1}</span><h3 className="mt-4 text-xl leading-tight text-[#2E241C]">{title}</h3><p className="mt-3 text-xs leading-[1.85] text-[#5C4E42]">{body}</p></article>)}</div>
    </div></section>

    <section id="triagem" className="scroll-mt-20 bg-[#E8DDD1] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div><p className="specialty-label text-[#8C735B]">{editorial.triageEyebrow}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.95] text-[#2E241C] sm:text-6xl">{copy.triage.title}</h2><p className="mt-5 max-w-sm text-sm leading-[1.9] text-[#5C4E42]">{copy.triage.intro}</p></div>
        <div><fieldset><legend className="sr-only">{copy.triage.legend}</legend><div className="space-y-2">{copy.triage.reasons.map((reason, index) => { const checked = selectedReasonIndexes.includes(index); return <button type="button" key={reason} aria-label={reason} aria-pressed={checked} onClick={() => toggleReason(index)} className={`flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] ${checked ? "border-[#8C735B] bg-[#F3ECE4]" : "border-[#D6C7B7] bg-[#FAF8F5] hover:border-[#8C735B]"}`}><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${checked ? "border-[#8C735B] bg-[#8C735B] text-white" : "border-[#CBBEAF] text-transparent"}`}><Check size={14}/></span><span className="flex-1 text-xs leading-[1.65] text-[#5C4E42]">{reason}</span><span aria-hidden="true" className="specialty-serif text-xl italic text-[#8C735B]">0{index + 1}</span></button>; })}</div></fieldset>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"><a href={whatsappLink(message)} target="_blank" rel="noreferrer" aria-disabled={!reasons.length} tabIndex={reasons.length ? 0 : -1} className={`booking-pop inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-6 text-[9px] font-semibold uppercase tracking-[.13em] ${reasons.length ? "bg-[#8C735B] text-white" : "pointer-events-none bg-[#D6C7B7] text-[#6E5D4E]"}`}>{copy.triage.send}<ArrowRight size={14}/></a>{!reasons.length && <p className="text-[10px] text-[#6E5D4E]">{copy.triage.hint}</p>}</div>
        </div>
      </div>
    </section>

    <section ref={journeyRef} id="jornada" className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-28"><p className="specialty-label text-[#8C735B]">{copy.journey.eyebrow}</p><h2 className="specialty-serif mt-4 text-5xl leading-[.95] text-[#2E241C] sm:text-6xl">{copy.journey.title}</h2><p className="mt-5 text-sm leading-[1.9] text-[#5C4E42]">{copy.journey.intro}</p></div>
        <div className="relative"><div aria-hidden="true" className="absolute bottom-8 left-[21px] top-8 w-px bg-[#D6C7B7]"/>{!reduceMotion && <motion.div aria-hidden="true" className="absolute bottom-8 left-[21px] top-8 w-px origin-top bg-[#8C735B]" style={{ scaleY: progressScale }}/>}
          <div className="space-y-3">{page.steps.slice(0, 6).map(([title, detail], index) => {
            const open = openStep === index; const active = activeStep === index;
            return <motion.article key={title} data-journey-index={index} className="relative pl-12" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: reduceMotion ? 0 : .48, ease: [.22, 1, .36, 1] }}>
              <button type="button" aria-current={active ? "step" : undefined} aria-expanded={open} onClick={() => setOpenStep(open ? null : index)} className={`flex w-full items-start gap-4 rounded-xl border bg-[#FBF9F6] p-5 text-left transition-colors ${active ? "border-[#8C735B]" : "border-[#D6C7B7]"}`}><span className={`absolute left-0 top-3 z-10 flex h-[43px] w-[43px] items-center justify-center rounded-full border specialty-serif text-xl transition-colors ${active ? "border-[#8C735B] bg-[#8C735B] text-white" : "border-[#B8965A] bg-[#FAF8F5] text-[#8C735B]"}`}>{String(index + 1).padStart(2, "0")}</span><span className="flex-1"><span className="block text-xl leading-tight text-[#2E241C]">{title}</span><AnimatePresence initial={false}>{open && <motion.span key="detail" className="mt-3 block max-w-xl text-xs leading-[1.85] text-[#5C4E42]" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: reduceMotion ? 0 : .22 }}>{editorial.notes[index] || detail}</motion.span>}</AnimatePresence></span><ChevronDown size={17} className={`mt-1 shrink-0 text-[#8C735B] transition-transform ${open ? "rotate-180" : ""}`}/></button>
            </motion.article>;
          })}</div>
        </div>
      </div>
    </section>

    <SpecialtyProfile specialty="clinico-geral" message={message}/>
    <SpecialtyInvestment specialty="clinico-geral"/>
    <SpecialtyFAQ specialty="clinico-geral"/>
    <ClinicVideo/><Contact pageOrigin="clinico-geral" initialInterest={page.interest} whatsappMessage={message}/><Footer/><FloatingWhatsApp message={message}/>
  </main>;
}
