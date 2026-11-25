import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronRight, CircleDot, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { TeamPortrait } from "@/components/TeamPortrait";
import { BeforeAfter, SpecialtyMedia } from "@/components/specialty/SpecialtyMedia";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { getImplantSolutionMessage } from "@/lib/specialtyInteractions";
import { useSpecialtyPage } from "@/hooks/useSpecialtyPage";
import { navigateTabs } from "@/lib/tabNavigation";

export default function ImplantesPage() {
  const page = useSpecialtyPage("implantes");
  const assets = siteConfig.specialtyAssets.implantes;
  const solutions = siteConfig.implantSolutions;
  const [selectedId, setSelectedId] = useState<string>(solutions[0]?.id ?? "");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const selected = solutions.find((solution) => solution.id === selectedId) ?? solutions[0];
  const message = selected ? getImplantSolutionMessage(selected.id) : siteConfig.whatsappMessages[page.message];
  const traditional = ["Comunicação entre equipes em etapas separadas", "Encaixe revisto após o envio da peça", "Cor e gengiva discutidas separadamente", "Preferências transmitidas entre profissionais", "Prazo sujeito à troca de informações entre etapas"];
  const integrated = ["Planejamento clínico e protético em conjunto", "Encaixe acompanhado desde o desenho", "Cor e gengiva planejadas com os ceramistas", "Provas estéticas e funcionais com o paciente", "Ajustes coordenados; carga imediata só quando indicada"];
  return (
    <main className="specialty-page min-h-[100dvh] bg-[#F8F7F5] text-[#28282a]">
      <Navbar whatsappMessage={message} />
      <section data-nav-theme="dark" className="relative overflow-hidden bg-[#141416] text-[#F5F2EC]">
        <div className="pointer-events-none absolute -right-28 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,.13),rgba(20,20,22,0)_68%)]" />
        <div className="mx-auto grid min-h-[690px] max-w-[1440px] gap-9 px-5 pb-16 pt-32 sm:px-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-16 lg:px-16 lg:pb-20">
          <div className="relative z-10">
            <p className="specialty-label text-[#C9A86A]">IMPLANTES · REABILITAÇÃO ORAL · ALPHAVILLE</p>
            <h1 className="mt-7 max-w-[690px] text-[clamp(3.4rem,7vw,6.7rem)] font-normal leading-[.86] tracking-[-.045em] text-[#F5F2EC]">Implantes e próteses com <em className="font-light text-[#C9A86A]">segurança para mastigar</em> e aparência natural.</h1>
            <p className="mt-7 max-w-[530px] text-sm leading-[1.9] text-[#c7c3bb]">{page.subheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link inline-flex min-h-14 items-center gap-3 bg-[#C9A86A] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-[#19191a] hover:bg-[#ddc38e]">Conversar sobre meu caso <ArrowRight size={15} /></a>
              <a href="#solucoes" className="specialty-link inline-flex min-h-14 items-center gap-3 border border-white/25 px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-[#F5F2EC] hover:border-[#C9A86A]">Explorar soluções <ChevronRight size={14} /></a>
            </div>
            <p className="mt-4 max-w-xl text-[10px] leading-relaxed text-[#aaa69e]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p>
          </div>
          <div className="relative min-h-[430px] border border-white/10 bg-[#1E1E22] lg:min-h-[550px]">
            <SpecialtyMedia src={assets.hero} alt="Ambiente de planejamento e reabilitação oral" expected="implantes-hero.jpg" loading="eager" className="absolute inset-0" placeholderClassName="bg-[#1E1E22] text-[#C9A86A]" />
            <div className="absolute bottom-5 left-5 right-5 border border-white/15 bg-[#171719]/85 p-5 backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-auto sm:max-w-[340px]">
              <p className="specialty-label text-[#C9A86A]">PLANEJAMENTO INTEGRADO</p><p className="mt-2 specialty-serif text-3xl leading-[1.02] text-[#F5F2EC]">Planejamento Cirúrgico + Laboratório Custom Smile</p><p className="mt-3 text-[10px] leading-relaxed text-[#c5c1b9]">Decisões clínicas e protéticas conversadas por etapas.</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto grid max-w-[1440px] sm:grid-cols-4">{page.pillars.map((pillar, i) => <div key={pillar} className="flex min-h-[76px] items-center gap-3 border-b border-white/10 px-5 sm:min-h-[92px] sm:border-b-0 sm:border-r sm:px-7 lg:px-12"><span className="specialty-serif text-xl text-[#C9A86A]">0{i + 1}</span><p className="text-[10px] leading-relaxed text-[#d0cbc2]">{pillar}</p></div>)}</div></div>
      </section>

      <section id="solucoes" className="scroll-mt-16 bg-[#F8F7F5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <div className="max-w-3xl"><p className="specialty-label text-[#927546]">EXPLORADOR DE SOLUÇÕES</p><h2 className="mt-5 text-5xl font-normal leading-[.9] sm:text-7xl">Um plano começa com <em className="font-light text-[#a3834f]">perguntas certas.</em></h2><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#6e6b65]">Escolha o cenário que mais se aproxima do seu. A conversa inicial orienta, mas a indicação só é definida após avaliação.</p></div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[310px_1fr] lg:gap-14">
            <div role="tablist" aria-label="Opções de reabilitação" aria-orientation="vertical" className="flex flex-col border-t border-[#d8d5d0]">
              {solutions.map((solution, index) => <button key={solution.id} id={`solution-tab-${solution.id}`} role="tab" aria-controls={`solution-panel-${solution.id}`} aria-selected={selected?.id === solution.id} tabIndex={selected?.id === solution.id ? 0 : -1} onClick={() => setSelectedId(solution.id)} onKeyDown={event => navigateTabs(event, index, solutions.length, next => setSelectedId(solutions[next].id))} className={`specialty-tab flex min-h-[70px] items-center justify-between gap-3 border-b border-[#d8d5d0] px-3 text-left text-[11px] font-medium transition-colors ${selected?.id === solution.id ? "text-[#896a3a]" : "text-[#77736d] hover:text-[#343332]"}`}><span><span aria-hidden="true" className="mr-4 specialty-serif text-lg italic">0{index + 1}</span>{solution.label}</span><ChevronRight size={15} /></button>)}
            </div>
            {selected && <article id={`solution-panel-${selected.id}`} role="tabpanel" aria-labelledby={`solution-tab-${selected.id}`} className="specialty-reveal border border-[#dedbd5] bg-white p-6 sm:p-10">
              <p className="specialty-label text-[#987a48]">POSSIBILIDADE CLÍNICA</p><h3 className="mt-4 text-4xl font-normal leading-none sm:text-5xl">{selected.label}</h3><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#64615c]">{selected.description}</p>
              <div className="mt-8 grid gap-6 border-t border-[#e6e2dc] pt-6 sm:grid-cols-2">
                <div><p className="specialty-label text-[#987a48]">PARA QUEM PODE SER AVALIADO</p><p className="mt-3 text-xs leading-[1.85] text-[#66625c]">{selected.indication}</p></div>
                <div><p className="specialty-label text-[#987a48]">ETAPAS E PROVISÓRIO</p>{Array.isArray(selected.stages) ? <ul className="mt-3 space-y-2">{selected.stages.map((step: string, i: number) => <li key={i} className="flex gap-2 text-xs leading-[1.8] text-[#66625c]"><Check size={14} className="mt-0.5 shrink-0 text-[#9a7c49]" />{step}</li>)}</ul> : <p className="mt-3 text-xs leading-[1.85] text-[#66625c]">{selected.stages}</p>}</div>
              </div>
              <p className="mt-6 flex items-start gap-2 border-t border-[#e6e2dc] pt-5 text-[10px] leading-relaxed text-[#77736d]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#9a7c49]" />A indicação, o uso de provisório e a sequência dependem de avaliação clínica individual.</p>
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-7 inline-flex min-h-12 items-center gap-3 bg-[#242426] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-white hover:bg-[#927546]">Conversar sobre {selected.label} <ArrowRight size={14} /></a>
            </article>}
          </div>
        </div>
      </section>

      <section className="bg-[#141416] py-20 text-[#F5F2EC] sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="specialty-label text-[#C9A86A]">PRECISÃO COMPARTILHADA</p><h2 className="mt-5 text-5xl font-normal leading-[.9] sm:text-7xl">Por que o laboratório integrado <em className="font-light text-[#C9A86A]">muda tudo.</em></h2></div><p className="max-w-xl text-sm leading-[1.9] text-[#c7c3bb]">Cirurgia e prótese são planejadas como partes do mesmo cuidado, aproximando intenção clínica e peça final.</p></div>
          <div className="mt-12 grid gap-0 border border-white/15 lg:grid-cols-[1fr_1fr_1.05fr]">
            <div className="border-b border-white/15 p-5 sm:p-7 lg:border-b-0 lg:border-r"><h3 className="text-2xl font-normal text-[#bdb8af]">Abordagem tradicional</h3><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#88847d]">Clínica e laboratório desconectados</p><ul className="mt-6 space-y-4">{traditional.map((text) => <li key={text} className="flex gap-3 text-xs leading-relaxed text-[#b8b4ad]"><CircleDot size={14} className="mt-0.5 shrink-0 text-[#77736d]" />{text}</li>)}</ul></div>
            <div className="border-b border-white/15 bg-[#1E1E22] p-5 sm:p-7 lg:border-b-0 lg:border-r"><h3 className="text-2xl font-normal text-[#e7ddc9]">Protocolo Raoni + Custom Smile</h3><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#C9A86A]">Integração desde o planejamento</p><ul className="mt-6 space-y-4">{integrated.map((text) => <li key={text} className="flex gap-3 text-xs leading-relaxed text-[#ded9d0]"><Check size={14} className="mt-0.5 shrink-0 text-[#C9A86A]" />{text}</li>)}</ul></div>
            <SpecialtyMedia src={assets.laboratory} alt="Integração do laboratório Custom Smile ao planejamento clínico" expected="implantes-laboratorio.jpg" className="min-h-[310px] bg-[#26262a]" placeholderClassName="bg-[#26262a] text-[#C9A86A]" />
          </div>
          <p className="mt-4 max-w-3xl text-[10px] leading-relaxed text-[#aaa69e]">Quadro explicativo de fluxos de trabalho, não uma avaliação de outros prestadores. Previsibilidade e prazos variam conforme o caso. Carga imediata é considerada somente quando houver indicação e condições clínicas adequadas.</p>
        </div>
      </section>

      <section className="bg-[#eeece8] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <div className="grid gap-7 md:grid-cols-[.25fr_1fr] md:items-center">
            <div className="flex h-14 w-14 items-center justify-center border border-[#c8b489] text-[#9c7c47]"><ShieldCheck size={24} strokeWidth={1.25} /></div>
            <div><p className="specialty-label text-[#927546]">CONFORTO CIRÚRGICO</p><h2 className="mt-3 text-4xl font-normal sm:text-5xl">Cuidado por etapas, sem pressa desnecessária.</h2><p className="mt-3 max-w-3xl text-sm leading-[1.9] text-[#65615c]">A sedação consciente pode ser considerada quando clinicamente indicada, após avaliação. O planejamento por etapas e a conversa sobre recuperação ajudam a organizar expectativas com segurança.</p></div>
          </div>
          <ol className="mt-12 grid gap-5 border-t border-[#d0c9be] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.steps.map(([title, copy], index) => <li key={title}><span className="specialty-serif text-3xl text-[#9c7c47]">0{index + 1}</span><h3 className="mt-3 text-2xl leading-tight">{title}</h3><p className="mt-3 text-xs leading-relaxed text-[#65615c]">{copy}</p></li>)}
          </ol>
        </div>
      </section>

      {siteConfig.showImplantesCases && <section className="bg-[#F8F7F5] py-20 sm:py-24"><div className="mx-auto max-w-[1280px] px-5 sm:px-10"><p className="specialty-label text-[#927546]">REABILITAÇÃO · CASO CLÍNICO</p><h2 className="mt-4 max-w-3xl text-5xl font-normal leading-[.92] sm:text-6xl">Um espaço reservado à documentação autorizada.</h2><p className="mt-4 max-w-2xl text-xs leading-[1.9] text-[#706b64]">A comparação exige documentação do mesmo caso e autorização de uso de imagem. Cada tratamento depende de avaliação e planejamento individuais.</p>{assets.cases[0] && <div className="mt-8 max-w-[850px]"><BeforeAfter item={assets.cases[0]} ethicalNote="Imagens meramente ilustrativas de casos clínicos reais documentados. Os resultados variam conforme as características biológicas e o planejamento individual de cada paciente." /></div>}</div></section>}

      <section className="bg-[#141416] py-16 text-[#F5F2EC] sm:py-24"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 md:grid-cols-[.75fr_1.25fr] md:items-center"><div className="mx-auto w-full max-w-[340px] border border-white/10 p-3"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials} /></div><div className="border-l border-[#C9A86A] pl-6 sm:pl-10"><p className="specialty-label text-[#C9A86A]">PROFISSIONAL EM DESTAQUE</p><h2 className="mt-5 text-5xl font-normal leading-[.95] sm:text-7xl">{page.shortName}</h2><p className="mt-4 text-[10px] uppercase tracking-[.16em] text-[#C9A86A]">{page.cro} <span className="mx-2 text-white/30">/</span> {page.role}</p><p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#c4c0b9]">{page.approvedBio ?? "Planejamento cirúrgico e protético apresentado em etapas, com atenção à função, às provas e à participação do paciente nas decisões possíveis para cada caso."}</p><p className="mt-4 text-[10px] leading-relaxed text-[#aaa69e]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-7 inline-flex min-h-12 items-center gap-3 border border-[#C9A86A] px-5 text-[9px] font-semibold uppercase tracking-[.15em] text-[#E5D1A7] hover:bg-[#C9A86A] hover:text-[#141416]">Solicitar avaliação <ArrowRight size={14} /></a></div></div></section>
      <section className="bg-[#eeece8] py-16 sm:py-20"><div className="mx-auto grid max-w-[1280px] gap-8 px-5 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="specialty-label text-[#927546]">INVESTIMENTO POR ETAPAS</p><h2 className="mt-4 text-4xl font-normal leading-[.95] sm:text-5xl">{page.investmentTitle}</h2></div><div><p className="text-sm leading-[1.9] text-[#65615c]">{page.investmentText}</p><p className="mt-5 flex items-start gap-2 text-[10px] leading-relaxed text-[#77736d]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#927546]" />A indicação, os custos e a sequência são discutidos após avaliação diagnóstica individual.</p></div></div></section>
      <section className="bg-[#F8F7F5] py-20 sm:py-28"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><div><p className="specialty-label text-[#927546]">DÚVIDAS FREQUENTES</p><h2 className="mt-5 text-5xl font-normal leading-[.92] sm:text-6xl">Informação antes de cada decisão.</h2></div><div className="border-t border-[#dedbd5]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#dedbd5]"><h3><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span className="text-xl leading-tight text-[#39393a]">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#927546] transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button></h3>{openFaq === index && <p className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#6c6a66]">{answer}</p>}</div>)}</div></div></section>
      <ClinicVideo />
      <Contact pageOrigin="implantes" initialInterest={page.interest} whatsappMessage={message} />
      <Footer /><FloatingWhatsApp message={message} />
    </main>
  );
}
