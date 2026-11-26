import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleHelp, Heart } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { TeamPortrait } from "@/components/TeamPortrait";
import { SpecialtyMedia } from "@/components/specialty/SpecialtyMedia";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { getTriageMessage } from "@/lib/specialtyInteractions";
import { useSpecialtyPage } from "@/hooks/useSpecialtyPage";

export default function ClinicoGeralPage() {
  const page = useSpecialtyPage("clinico-geral");
  const assets = siteConfig.specialtyAssets["clinico-geral"];
  const reasons = siteConfig.generalTriageReasons;
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [openStep, setOpenStep] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const journeyRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start 70%", "end 70%"] });
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  useEffect(() => {
    const section = journeyRef.current;
    if (!section) return;
    const circles = Array.from(section.querySelectorAll<HTMLElement>(".specialty-step-number"));
    let frame: number | null = null;
    let highlighted = 0;
    const updateHighlight = () => {
      frame = null;
      const middle = window.innerHeight / 2;
      let nearest = highlighted;
      let distance = Infinity;
      circles.forEach((circle, index) => {
        const bounds = circle.getBoundingClientRect();
        const nextDistance = Math.abs(bounds.top + bounds.height / 2 - middle);
        if (nextDistance < distance) {
          distance = nextDistance;
          nearest = index;
        }
      });
      // Only colors change on scroll; expansion remains exclusively manual.
      if (nearest !== highlighted) {
        highlighted = nearest;
        setActiveStep(nearest);
      }
    };
    const scheduleHighlight = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateHighlight);
    };
    window.addEventListener("scroll", scheduleHighlight, { passive: true });
    window.addEventListener("resize", scheduleHighlight);
    scheduleHighlight();
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleHighlight);
      window.removeEventListener("resize", scheduleHighlight);
    };
  }, []);
  const baseMessage = siteConfig.whatsappMessages[page.message];
  const message = selectedReasons.length ? getTriageMessage(selectedReasons) : baseMessage;
  const toggleReason = (reason: string) => setSelectedReasons((current) => current.includes(reason) ? current.filter((item) => item !== reason) : [...current, reason]);
  const timelineDetails = [
    "Escuta do que trouxe você à consulta e avaliação clínica com câmera intraoral; exames quando necessários.",
    "Prioridades, possibilidades e limites organizados em conjunto, com espaço para suas perguntas.",
    "Cuidados de saúde e prevenção são priorizados antes de outras etapas, quando necessário.",
    "Cada procedimento é explicado antes de começar. Recursos de conforto são avaliados individualmente.",
    "Quando houver próteses ou peças, o planejamento pode ser integrado ao laboratório Custom Smile.",
    "Orientações e retornos são combinados conforme suas necessidades e o cuidado realizado.",
  ];
  return (
    <main className="specialty-page min-h-[100dvh] overflow-x-clip bg-[#FAF8F5] text-[#2E241C]">
      <Navbar whatsappMessage={message} />
      <section data-nav-theme="light" className="relative overflow-hidden bg-[#F6F2EA] pb-16 pt-24 text-[#2E241C] lg:pb-24 lg:pt-28">
        <div className="absolute inset-y-0 right-0 top-0 w-full lg:w-[68%]">
          <SpecialtyMedia src={assets.hero} alt="Profissional realizando atendimento odontológico" expected="hero-clinica-geral.jpg" loading="eager" className="absolute inset-0 lg:opacity-80" placeholderClassName="bg-[#F6F2EA] text-[#8C735B]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[#F6F2EA]/[.82] lg:bg-transparent lg:bg-[linear-gradient(90deg,#F6F2EA_0%,rgba(246,242,234,.92)_42%,rgba(246,242,234,.15)_100%)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#F6F2EA] via-transparent to-[#F6F2EA]/40" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="relative z-10 max-w-2xl">
            <p className="specialty-label text-[#8C735B]">CLÍNICO GERAL · ALPHAVILLE</p>
            <h1 className="mt-5 text-[clamp(3.2rem,7vw,6.7rem)] font-normal leading-[.88] tracking-[-.04em] text-[#2E241C]">Todo o cuidado com a saúde do seu sorriso <em className="font-light text-[#8C735B]">em um só lugar.</em></h1>
            <p className="mt-6 max-w-[600px] text-sm leading-[1.95] text-[#5C4E42]">{page.subheadline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/90 px-4 py-3 text-[9px] font-medium uppercase tracking-[.1em] text-[#8C735B]"><CircleHelp size={15} /> Câmera intraoral</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/90 px-4 py-3 text-[9px] font-medium uppercase tracking-[.1em] text-[#8C735B]"><Heart size={15} /> Sedação consciente quando indicada</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#8C735B] px-7 text-[9px] font-semibold uppercase tracking-[.15em] text-white hover:bg-[#755E49]">Conversar com a equipe <ArrowRight size={15} /></a>
              <a href="#triagem" className="specialty-link inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#BFAF9D] px-7 text-[9px] font-semibold uppercase tracking-[.15em] text-[#8C735B] hover:bg-[#F3ECE4]">Encontrar meu próximo passo <ChevronDown size={15} /></a>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-[#6E5D4E]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {page.pillars.map(pillar => <li key={pillar} className="flex items-center gap-3 rounded-2xl bg-[#F3ECE4] px-4 py-4 text-[10px] leading-relaxed text-[#5C4E42]"><Check size={15} className="shrink-0 text-[#8C735B]" />{pillar}</li>)}
          </ul>
        </div>
      </section>

      <section id="triagem" className="scroll-mt-16 bg-white py-20 sm:py-28">
        <span id="motivo" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div><p className="specialty-label text-[#8C735B]">COMECE PELO QUE IMPORTA</p><h2 className="mt-5 text-5xl font-normal leading-[.92] sm:text-7xl">Qual é o seu motivo <em className="font-light text-[#8C735B]">hoje?</em></h2><p className="mt-5 max-w-sm text-sm leading-[1.9] text-[#6E5D4E]">Você pode selecionar mais de uma opção. A equipe recebe o contexto e conversa com você sem pressupor um tratamento.</p></div>
          <div>
            <fieldset>
              <legend className="sr-only">Selecione um ou mais motivos para procurar atendimento</legend>
              <div className="space-y-2">
                {reasons.map((reason, index) => {
                  const checked = selectedReasons.includes(reason);
                   return <button type="button" key={reason} aria-label={reason} aria-pressed={checked} onClick={() => toggleReason(reason)} className={`specialty-choice flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors sm:px-6 sm:py-5 ${checked ? "border-[#8C735B] bg-[#EFE7DE]" : "border-[#D6C7B7] bg-white hover:border-[#B9A894]"}`}><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${checked ? "border-[#8C735B] bg-[#8C735B] text-white" : "border-[#CBBEAF] text-transparent"}`}><Check size={14} /></span><span className="flex-1 text-xs leading-[1.65] text-[#5C4E42]">{reason}</span><span aria-hidden="true" className="specialty-serif text-xl italic text-[#8C735B]">0{index + 1}</span></button>;
                })}
              </div>
            </fieldset>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" aria-disabled={!selectedReasons.length} tabIndex={selectedReasons.length ? 0 : -1} className={`specialty-link inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-[9px] font-semibold uppercase tracking-[.14em] ${selectedReasons.length ? "bg-[#8C735B] text-white hover:bg-[#755E49]" : "pointer-events-none bg-[#EFE7DE] text-[#8A7E70]"}`}>Enviar meu motivo pelo WhatsApp <ArrowRight size={14} /></a>
              {!selectedReasons.length && <p className="text-[10px] text-[#817568]">Selecione um motivo para personalizar a mensagem.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3ECE4] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="order-2 lg:order-1"><p className="specialty-label text-[#8C735B]">CUIDADO EXPLICADO</p><h2 className="mt-5 max-w-xl text-5xl font-normal leading-[.9] sm:text-7xl">Odontologia sem pressa e sem medo.</h2><p className="mt-6 max-w-xl text-sm leading-[1.95] text-[#5C4E42]">A câmera intraoral permite observar a imagem junto com a equipe. Entender o que está acontecendo pode tornar a conversa mais clara e ajudar você a decidir com tranquilidade.</p><div className="mt-8 space-y-4 border-t border-[#D6C7B7] pt-6"><p className="flex gap-3 text-xs leading-[1.8] text-[#5C4E42]"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8C735B] text-white"><Check size={12} /></span>Você acompanha a avaliação na tela e pode perguntar durante a consulta.</p><p className="flex gap-3 text-xs leading-[1.8] text-[#5C4E42]"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8C735B] text-white"><Check size={12} /></span>Sedação consciente pode ser considerada quando clinicamente indicada, após avaliação.</p></div></div>
          <div className="order-1 lg:order-2"><SpecialtyMedia src={assets.care} alt="Consulta odontológica com atenção individual" expected="clinico-atendimento.jpg" className="aspect-[4/5] rounded-[28px] bg-[#E8DDD1] sm:aspect-[5/4]" placeholderClassName="rounded-[28px] bg-[#E8DDD1] text-[#8C735B]" /><p className="mt-3 text-right text-[9px] uppercase tracking-[.16em] text-[#6E5D4E]">Tempo para escutar. Clareza para escolher.</p></div>
        </div>
      </section>

      <section ref={journeyRef} id="jornada" className="bg-[#FAF8F5] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-28"><p className="specialty-label text-[#8C735B]">UMA JORNADA CLARA</p><h2 className="mt-5 text-5xl font-normal leading-[.9] text-[#2E241C] sm:text-7xl">Seis passos.<br /><em className="font-light text-[#8C735B]">No seu ritmo.</em></h2><p className="mt-5 text-sm leading-[1.9] text-[#6E5D4E]">Toque em cada etapa para saber o que pode acontecer. A sequência é adaptada ao diagnóstico e às suas necessidades.</p></div>
          <div className="relative">
            <div className="absolute bottom-8 left-[21px] top-8 w-px bg-[#D6C7B7]" aria-hidden="true" />
            {!reduceMotion && <motion.div className="absolute bottom-8 left-[21px] top-8 w-px origin-top bg-[#8C735B] will-change-transform" style={{ scaleY: progressScale }} aria-hidden="true" />}
            <div className="space-y-3">
              {page.steps.slice(0, 6).map(([title, copy], index) => {
                const open = openStep === index;
                const active = activeStep === index;
                return <motion.article key={title} data-journey-index={index} className="relative pl-14" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
                  <button type="button" className={`specialty-step flex w-full items-start gap-4 rounded-2xl border bg-white px-5 py-5 text-left shadow-[0_7px_28px_rgba(46,36,28,.035)] transition-colors duration-300 ${active ? "border-[#8C735B]" : "border-[#E3D9CD]"}`} aria-current={active ? "step" : undefined} aria-expanded={open} onClick={() => setOpenStep(open ? null : index)}>
                    <span className="specialty-step-number absolute left-0 top-4 z-10 flex h-[43px] w-[43px] items-center justify-center rounded-full border border-[#8C735B] bg-[#FAF8F5] specialty-serif text-xl text-[#8C735B] transition-colors duration-300">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1"><span className="block text-2xl leading-none text-[#2E241C]">{title}</span>
                      <AnimatePresence initial={false}>
                        {open && <motion.span key="detail" className="mt-3 block max-w-xl text-xs leading-[1.85] text-[#6E5D4E]" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: reduceMotion ? 0 : 0.24 }}>{timelineDetails[index] || copy}</motion.span>}
                      </AnimatePresence>
                    </span>
                    <ChevronDown size={17} className={`mt-1 shrink-0 text-[#8C735B] transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                </motion.article>;
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#8C735B] py-16 text-[#FAF8F5] sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div className="mx-auto w-full max-w-[350px] rounded-[26px] bg-white/10 p-3"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials} /></div>
          <div><p className="specialty-label text-[#F0DDB9]">PROFISSIONAL EM DESTAQUE</p><h2 className="mt-5 text-5xl font-normal leading-[.92] text-white sm:text-7xl">{page.shortName}</h2><p className="mt-4 text-[10px] uppercase tracking-[.16em] text-[#F0DDB9]">{page.cro} <span className="mx-2 text-white/40">/</span> {page.role}</p><p className="mt-5 max-w-xl text-sm leading-[1.9] text-white/90">{page.approvedBio ?? "Atendimento próximo e explicativo, com espaço para dúvidas e decisões compartilhadas. O cuidado começa por entender o que é importante para você."}</p><p className="mt-4 text-[10px] leading-relaxed text-white/80">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F3ECE4] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-[#755E49] hover:bg-white">Agendar uma avaliação <ArrowRight size={14} /></a></div>
        </div>
      </section>

      <section className="bg-[#F6F2EA] px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-7 rounded-3xl border border-[#D6C7B7] bg-[#F3ECE4] p-7 shadow-[0_12px_48px_rgba(46,36,28,.04)] sm:p-12 md:grid-cols-[.8fr_1.2fr] md:gap-12">
          <div><p className="specialty-label text-[#8C735B]">PLANEJAMENTO SEM SURPRESAS</p><h2 className="mt-4 text-4xl leading-none text-[#2E241C] sm:text-5xl">{page.investmentTitle}</h2></div>
          <p className="self-center text-sm leading-[1.95] text-[#5C4E42]">{page.investmentText}</p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <div><p className="specialty-label text-[#8C735B]">PERGUNTAS FREQUENTES</p><h2 className="mt-5 text-5xl font-normal leading-[.92] text-[#2E241C] sm:text-6xl">Você pode perguntar antes de decidir.</h2><p className="mt-5 text-xs leading-[1.9] text-[#6E5D4E]">Informação clara faz parte do cuidado.</p></div>
          <div className="border-t border-[#D6C7B7]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#D6C7B7]"><h3><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span className="text-xl leading-tight text-[#2E241C]">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#8C735B] transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button></h3>{openFaq === index && <p className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#6E5D4E]">{answer}</p>}</div>)}</div>
        </div>
      </section>

      <ClinicVideo />
      <Contact pageOrigin="clinico-geral" initialInterest={page.interest} whatsappMessage={message} />
      <Footer /><FloatingWhatsApp message={message} />
    </main>
  );
}
