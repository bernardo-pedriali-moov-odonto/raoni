import { useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleHelp, Heart } from "lucide-react";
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);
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
    <main className="specialty-page min-h-[100dvh] bg-[#F6F2EA] text-[#343a34]">
      <Navbar whatsappMessage={message} />
      <section data-nav-theme="light" className="relative overflow-hidden bg-[#F6F2EA] pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-8 max-w-[800px]">
            <p className="specialty-label text-[#4E5D52]">CLÍNICO GERAL · ALPHAVILLE</p>
            <h1 className="mt-5 text-[clamp(3.2rem,7vw,6.7rem)] font-normal leading-[.88] tracking-[-.04em] text-[#343a34]">Todo o cuidado com a saúde do seu sorriso <em className="font-light text-[#4E5D52]">em um só lugar.</em></h1>
            <p className="mt-6 max-w-[600px] text-sm leading-[1.95] text-[#686d64]">{page.subheadline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#4E5D52] px-7 text-[9px] font-semibold uppercase tracking-[.15em] text-white hover:bg-[#39473d]">Conversar com a equipe <ArrowRight size={15} /></a>
              <a href="#triagem" className="specialty-link inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#c8cfc5] px-7 text-[9px] font-semibold uppercase tracking-[.15em] text-[#4E5D52] hover:bg-white">Encontrar meu próximo passo <ChevronDown size={15} /></a>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-[#77796f]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p>
          </div>
          <div className="relative">
            <SpecialtyMedia src={assets.hero} alt="Ambiente acolhedor para atendimento odontológico" expected="clinico-hero.jpg" loading="eager" className="aspect-[16/9] max-h-[600px] rounded-[28px] bg-[#ddd9cd] sm:aspect-[2.15/1] sm:rounded-[36px]" placeholderClassName="rounded-[28px] bg-[#e8e4d9] text-[#4E5D52] sm:rounded-[36px]" />
            <div className="absolute -bottom-5 left-4 right-4 flex flex-col gap-3 sm:bottom-7 sm:left-7 sm:right-auto sm:flex-row">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e4e0d7] bg-white/95 px-4 py-3 text-[9px] font-medium uppercase tracking-[.1em] text-[#4E5D52] shadow-sm"><CircleHelp size={15} /> Câmera intraoral</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e4e0d7] bg-white/95 px-4 py-3 text-[9px] font-medium uppercase tracking-[.1em] text-[#4E5D52] shadow-sm"><Heart size={15} /> Sedação consciente quando indicada</span>
            </div>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {page.pillars.map(pillar => <li key={pillar} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-4 text-[10px] leading-relaxed text-[#4E5D52]"><Check size={15} className="shrink-0" />{pillar}</li>)}
          </ul>
        </div>
      </section>

      <section id="triagem" className="scroll-mt-16 bg-white py-20 sm:py-28">
        <span id="motivo" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div><p className="specialty-label text-[#4E5D52]">COMECE PELO QUE IMPORTA</p><h2 className="mt-5 text-5xl font-normal leading-[.92] sm:text-7xl">Qual é o seu motivo <em className="font-light text-[#4E5D52]">hoje?</em></h2><p className="mt-5 max-w-sm text-sm leading-[1.9] text-[#71756d]">Você pode selecionar mais de uma opção. A equipe recebe o contexto e conversa com você sem pressupor um tratamento.</p></div>
          <div>
            <fieldset>
              <legend className="sr-only">Selecione um ou mais motivos para procurar atendimento</legend>
              <div className="space-y-2">
                {reasons.map((reason, index) => {
                  const checked = selectedReasons.includes(reason);
                   return <button type="button" key={reason} aria-label={reason} aria-pressed={checked} onClick={() => toggleReason(reason)} className={`specialty-choice flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors sm:px-6 sm:py-5 ${checked ? "border-[#4E5D52] bg-[#edf1eb]" : "border-[#e4e5df] bg-white hover:border-[#b7c2b7]"}`}><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${checked ? "border-[#4E5D52] bg-[#4E5D52] text-white" : "border-[#c5c9c0] text-transparent"}`}><Check size={14} /></span><span className="flex-1 text-xs leading-[1.65] text-[#4f554e]">{reason}</span><span aria-hidden="true" className="specialty-serif text-xl italic text-[#9aa298]">0{index + 1}</span></button>;
                })}
              </div>
            </fieldset>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" aria-disabled={!selectedReasons.length} tabIndex={selectedReasons.length ? 0 : -1} className={`specialty-link inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-[9px] font-semibold uppercase tracking-[.14em] ${selectedReasons.length ? "bg-[#4E5D52] text-white hover:bg-[#39473d]" : "pointer-events-none bg-[#e7e8e2] text-[#777b73]"}`}>Enviar meu motivo pelo WhatsApp <ArrowRight size={14} /></a>
              {!selectedReasons.length && <p className="text-[10px] text-[#81847b]">Selecione um motivo para personalizar a mensagem.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e9e6dc] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div className="order-2 lg:order-1"><p className="specialty-label text-[#4E5D52]">CUIDADO EXPLICADO</p><h2 className="mt-5 max-w-xl text-5xl font-normal leading-[.9] sm:text-7xl">Odontologia sem pressa e sem medo.</h2><p className="mt-6 max-w-xl text-sm leading-[1.95] text-[#666a61]">A câmera intraoral permite observar a imagem junto com a equipe. Entender o que está acontecendo pode tornar a conversa mais clara e ajudar você a decidir com tranquilidade.</p><div className="mt-8 space-y-4 border-t border-[#d1d0c6] pt-6"><p className="flex gap-3 text-xs leading-[1.8] text-[#555c54]"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4E5D52] text-white"><Check size={12} /></span>Você acompanha a avaliação na tela e pode perguntar durante a consulta.</p><p className="flex gap-3 text-xs leading-[1.8] text-[#555c54]"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4E5D52] text-white"><Check size={12} /></span>Sedação consciente pode ser considerada quando clinicamente indicada, após avaliação.</p></div></div>
          <div className="order-1 lg:order-2"><SpecialtyMedia src={assets.care} alt="Consulta odontológica com atenção individual" expected="clinico-atendimento.jpg" className="aspect-[4/5] rounded-[28px] bg-[#d5d4c9] sm:aspect-[5/4]" placeholderClassName="rounded-[28px] bg-[#deded4] text-[#4E5D52]" /><p className="mt-3 text-right text-[9px] uppercase tracking-[.16em] text-[#73786e]">Tempo para escutar. Clareza para escolher.</p></div>
        </div>
      </section>

      <section id="jornada" className="bg-[#F6F2EA] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start"><p className="specialty-label text-[#4E5D52]">UMA JORNADA CLARA</p><h2 className="mt-5 text-5xl font-normal leading-[.9] sm:text-7xl">Seis passos.<br /><em className="font-light text-[#4E5D52]">No seu ritmo.</em></h2><p className="mt-5 text-sm leading-[1.9] text-[#6e726a]">Toque em cada etapa para saber o que pode acontecer. A sequência é adaptada ao diagnóstico e às suas necessidades.</p></div>
          <div className="relative">
            <div className="absolute bottom-8 left-[21px] top-8 w-px bg-[#c8cfc3]" aria-hidden="true" />
            <div className="space-y-3">
              {page.steps.slice(0, 6).map(([title, copy], index) => {
                const open = activeStep === index;
                return <article key={title} className="relative pl-14">
                  <button type="button" className="specialty-step flex w-full items-start gap-4 rounded-2xl border border-[#e1e2da] bg-white px-5 py-5 text-left shadow-[0_7px_28px_rgba(52,58,52,.035)]" aria-current={open ? "step" : undefined} aria-expanded={open} onClick={() => setActiveStep(open ? -1 : index)}>
                    <span className={`specialty-step-number absolute left-0 top-4 z-10 flex h-[43px] w-[43px] items-center justify-center rounded-full border border-[#4E5D52] bg-[#F6F2EA] specialty-serif text-xl text-[#4E5D52] [--step-ink:#fff]`}>{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1"><span className="block text-2xl leading-none text-[#3f4940]">{title}</span>{open && <span className="mt-3 block max-w-xl text-xs leading-[1.85] text-[#71756d]">{timelineDetails[index] || copy}</span>}</span>
                    <ChevronDown size={17} className={`mt-1 shrink-0 text-[#4E5D52] transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                </article>;
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#4E5D52] py-16 text-[#f7f5ef] sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div className="mx-auto w-full max-w-[350px] rounded-[26px] bg-white/10 p-3"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials} /></div>
          <div><p className="specialty-label text-[#e0c78f]">PROFISSIONAL EM DESTAQUE</p><h2 className="mt-5 text-5xl font-normal leading-[.92] sm:text-7xl">{page.shortName}</h2><p className="mt-4 text-[10px] uppercase tracking-[.16em] text-[#e0c78f]">{page.cro} <span className="mx-2 text-white/40">/</span> {page.role}</p><p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#e3e5de]">{page.approvedBio ?? "Atendimento próximo e explicativo, com espaço para dúvidas e decisões compartilhadas. O cuidado começa por entender o que é importante para você."}</p><p className="mt-4 text-[10px] leading-relaxed text-[#d4dbd1]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F6F2EA] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-[#4E5D52] hover:bg-white">Agendar uma avaliação <ArrowRight size={14} /></a></div>
        </div>
      </section>

      <section className="bg-[#F6F2EA] px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-7 rounded-3xl border border-[#e2e4dd] bg-white p-7 shadow-[0_12px_48px_rgba(52,58,52,.04)] sm:p-12 md:grid-cols-[.8fr_1.2fr] md:gap-12">
          <div><p className="specialty-label text-[#4E5D52]">PLANEJAMENTO SEM SURPRESAS</p><h2 className="mt-4 text-4xl leading-none sm:text-5xl">{page.investmentTitle}</h2></div>
          <p className="self-center text-sm leading-[1.95] text-[#686d64]">{page.investmentText}</p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <div><p className="specialty-label text-[#4E5D52]">PERGUNTAS FREQUENTES</p><h2 className="mt-5 text-5xl font-normal leading-[.92] sm:text-6xl">Você pode perguntar antes de decidir.</h2><p className="mt-5 text-xs leading-[1.9] text-[#73766e]">Informação clara faz parte do cuidado.</p></div>
          <div className="border-t border-[#e2e4dd]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#e2e4dd]"><h3><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span className="text-xl leading-tight text-[#434c43]">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#4E5D52] transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button></h3>{openFaq === index && <p className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#72766e]">{answer}</p>}</div>)}</div>
        </div>
      </section>

      <ClinicVideo />
      <Contact pageOrigin="clinico-geral" initialInterest={page.interest} whatsappMessage={message} />
      <Footer /><FloatingWhatsApp message={message} />
    </main>
  );
}
