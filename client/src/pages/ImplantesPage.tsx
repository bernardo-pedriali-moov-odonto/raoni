import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronRight, CircleDot, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { TeamPortrait } from "@/components/TeamPortrait";
import { SpecialtyMedia } from "@/components/specialty/SpecialtyMedia";
import { MobileHeroBackdrop } from "@/components/specialty/MobileHeroBackdrop";
import { BeforeAfterSlider } from "@/components/specialty/BeforeAfterSlider";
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
    <main className="specialty-page min-h-[100dvh] bg-[#FAF8F5] text-[#2E241C]">
      <Navbar whatsappMessage={message} />
      <section data-nav-theme="light" className="relative overflow-hidden bg-[#F6F2EA] text-[#2E241C] lg:bg-[#E8DDD1]">
        <MobileHeroBackdrop src={assets.hero} alt="Detalhe de um sorriso" expected="hero-implantes.png" />
        <div className="pointer-events-none absolute -right-28 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(140,115,91,.12),rgba(232,221,209,0)_68%)]" />
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-9 px-5 pb-14 pt-28 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-16 lg:py-20">
          <div className="relative z-10 lg:col-span-7">
            <p className="specialty-label text-[#8C735B]">IMPLANTES · REABILITAÇÃO ORAL · ALPHAVILLE</p>
            <h1 className="mt-7 max-w-[690px] text-[clamp(3.1rem,5.8vw,5.5rem)] font-normal leading-[.94] tracking-[-.045em] text-[#2E241C]">Implantes e próteses com <em className="font-light text-[#8C735B]">segurança para mastigar</em> e aparência natural.</h1>
            <p className="mt-7 max-w-[530px] text-sm leading-[1.9] text-[#5C4E42]">{page.subheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link inline-flex min-h-14 items-center gap-3 bg-[#8C735B] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-[#FAF8F5] hover:bg-[#755E49]">Conversar sobre meu caso <ArrowRight size={15} /></a>
              <a href="#solucoes" className="specialty-link inline-flex min-h-14 items-center gap-3 border border-[#B9A894] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-[#2E241C] hover:border-[#8C735B]">Explorar soluções <ChevronRight size={14} /></a>
            </div>
            <p className="mt-4 max-w-xl text-[10px] leading-relaxed text-[#6E5D4E]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p>
          </div>
          <figure className="mx-auto hidden w-full max-w-[420px] lg:col-span-5 lg:block lg:max-w-[520px]">
            <div className="relative aspect-[6/5] max-h-[440px] [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_80%,transparent_100%)]">
            <SpecialtyMedia src={assets.hero} alt="Detalhe de um sorriso" expected="hero-implantes.png" loading="eager" className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_70%,transparent_100%)]" placeholderClassName="text-[#8C735B]" />
            </div>
            <figcaption className="mt-4 border-t border-[#D6C7B7] pt-4">
              <p className="specialty-label text-[#8C735B]">PLANEJAMENTO INTEGRADO</p><p className="mt-2 specialty-serif text-2xl leading-[1.05] text-[#2E241C]">Planejamento Cirúrgico + Laboratório Custom Smile</p><p className="mt-2 text-[10px] leading-relaxed text-[#5C4E42]">Decisões clínicas e protéticas conversadas por etapas.</p>
            </figcaption>
          </figure>
        </div>
        <div className="relative z-10 border-t border-[#D6C7B7]"><div className="mx-auto grid max-w-[1440px] sm:grid-cols-4">{page.pillars.map((pillar, i) => <div key={pillar} className="flex min-h-[76px] items-center gap-3 border-b border-[#D6C7B7] px-5 sm:min-h-[92px] sm:border-b-0 sm:border-r sm:px-7 lg:px-12"><span className="specialty-serif text-xl text-[#8C735B]">0{i + 1}</span><p className="text-[10px] leading-relaxed text-[#5C4E42]">{pillar}</p></div>)}</div></div>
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
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-7 inline-flex min-h-12 items-center gap-3 bg-[#8C735B] px-6 text-[9px] font-semibold uppercase tracking-[.15em] text-white hover:bg-[#755E49]">Conversar sobre {selected.label} <ArrowRight size={14} /></a>
            </article>}
          </div>
        </div>
      </section>

      <section className="bg-[#8C735B] py-20 text-[#FAF8F5] sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="specialty-label text-[#F0DDB9]">PRECISÃO COMPARTILHADA</p><h2 className="mt-5 text-5xl font-normal leading-[.9] text-[#FAF8F5] sm:text-7xl">Por que o laboratório integrado <em className="font-light text-[#F0DDB9]">muda tudo.</em></h2></div><p className="max-w-xl text-sm leading-[1.9] text-[#F0E8DF]">Cirurgia e prótese são planejadas como partes do mesmo cuidado, aproximando intenção clínica e peça final.</p></div>
          <div className="mt-12 grid gap-0 border border-white/25 lg:grid-cols-[1fr_1fr_1.05fr]">
            <div className="border-b border-white/25 p-5 sm:p-7 lg:border-b-0 lg:border-r"><h3 className="text-2xl font-normal text-[#F3ECE4]">Abordagem tradicional</h3><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#E1D2C2]">Clínica e laboratório desconectados</p><ul className="mt-6 space-y-4">{traditional.map((text) => <li key={text} className="flex gap-3 text-xs leading-relaxed text-[#F0E8DF]"><CircleDot size={14} className="mt-0.5 shrink-0 text-[#E2D3C3]" />{text}</li>)}</ul></div>
            <div className="border-b border-white/25 bg-[#755E49] p-5 sm:p-7 lg:border-b-0 lg:border-r"><h3 className="text-2xl font-normal text-white">Protocolo Raoni + Custom Smile</h3><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-[#F0DDB9]">Integração desde o planejamento</p><ul className="mt-6 space-y-4">{integrated.map((text) => <li key={text} className="flex gap-3 text-xs leading-relaxed text-white/90"><Check size={14} className="mt-0.5 shrink-0 text-[#F0DDB9]" />{text}</li>)}</ul></div>
            <SpecialtyMedia src={assets.laboratory} alt="Integração do laboratório Custom Smile ao planejamento clínico" expected="implantes-laboratorio.jpg" className="min-h-[310px] bg-[#755E49]" placeholderClassName="bg-[#755E49] text-[#F0DDB9]" />
          </div>
          <p className="mt-4 max-w-3xl text-[10px] leading-relaxed text-[#F0E8DF]">Quadro explicativo de fluxos de trabalho, não uma avaliação de outros prestadores. Previsibilidade e prazos variam conforme o caso. Carga imediata é considerada somente quando houver indicação e condições clínicas adequadas.</p>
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

      {siteConfig.showImplantesCases && <section className="bg-[#DFD2C4] py-20 sm:py-24"><div className="mx-auto max-w-[1280px] px-5 sm:px-10"><p className="specialty-label text-[#8C735B]">REABILITAÇÃO · CASOS CLÍNICOS</p><h2 className="mt-4 max-w-3xl text-5xl font-normal leading-[.92] text-[#2E241C] sm:text-6xl">Planejamento que acompanha cada detalhe.</h2><p className="mt-4 max-w-2xl text-xs leading-[1.9] text-[#5C4E42]">A comparação exige documentação do mesmo caso e autorização de uso de imagem. Cada tratamento depende de avaliação e planejamento individuais.</p><div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">{assets.cases.map((item) => <BeforeAfterSlider key={item.id} item={item} />)}</div><p className="mt-6 max-w-3xl text-[10px] leading-relaxed text-[#6E5D4E]">Imagens de casos clínicos dependem de autorização. Resultados variam conforme as características biológicas e o planejamento individual de cada paciente.</p></div></section>}

      <section className="bg-[#E8DDD1] py-16 text-[#2E241C] sm:py-24"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 md:grid-cols-[.75fr_1.25fr] md:items-center"><div className="mx-auto w-full max-w-[340px] rounded-xl border border-[#D6C7B7] bg-[#F3ECE4] p-3"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials} /></div><div className="border-l border-[#8C735B] pl-6 sm:pl-10"><p className="specialty-label text-[#8C735B]">PROFISSIONAL EM DESTAQUE</p><h2 className="mt-5 text-5xl font-normal leading-[.95] text-[#2E241C] sm:text-7xl">{page.shortName}</h2><p className="mt-4 text-[10px] uppercase tracking-[.16em] text-[#8C735B]">{page.cro} <span className="mx-2 text-[#A69685]">/</span> {page.role}</p><p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#5C4E42]">{page.approvedBio ?? "Planejamento cirúrgico e protético apresentado em etapas, com atenção à função, às provas e à participação do paciente nas decisões possíveis para cada caso."}</p><p className="mt-4 text-[10px] leading-relaxed text-[#6E5D4E]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-7 inline-flex min-h-12 items-center gap-3 border border-[#8C735B] px-5 text-[9px] font-semibold uppercase tracking-[.15em] text-[#755E49] hover:bg-[#8C735B] hover:text-[#FAF8F5]">Solicitar avaliação <ArrowRight size={14} /></a></div></div></section>
      <section className="bg-[#eeece8] py-16 sm:py-20"><div className="mx-auto grid max-w-[1280px] gap-8 px-5 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="specialty-label text-[#927546]">INVESTIMENTO POR ETAPAS</p><h2 className="mt-4 text-4xl font-normal leading-[.95] sm:text-5xl">{page.investmentTitle}</h2></div><div><p className="text-sm leading-[1.9] text-[#65615c]">{page.investmentText}</p><p className="mt-5 flex items-start gap-2 text-[10px] leading-relaxed text-[#77736d]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#927546]" />A indicação, os custos e a sequência são discutidos após avaliação diagnóstica individual.</p></div></div></section>
      <section className="bg-[#F8F7F5] py-20 sm:py-28"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><div><p className="specialty-label text-[#927546]">DÚVIDAS FREQUENTES</p><h2 className="mt-5 text-5xl font-normal leading-[.92] sm:text-6xl">Informação antes de cada decisão.</h2></div><div className="border-t border-[#dedbd5]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#dedbd5]"><h3><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span className="text-xl leading-tight text-[#39393a]">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#927546] transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button></h3>{openFaq === index && <p className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#6c6a66]">{answer}</p>}</div>)}</div></div></section>
      <ClinicVideo />
      <Contact pageOrigin="implantes" initialInterest={page.interest} whatsappMessage={message} />
      <Footer /><FloatingWhatsApp message={message} />
    </main>
  );
}
