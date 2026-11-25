import { useState } from "react";
import { ArrowDownRight, ArrowRight, Camera, ChevronDown, MoveRight, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { TeamPortrait } from "@/components/TeamPortrait";
import { BeforeAfter, SpecialtyMedia } from "@/components/specialty/SpecialtyMedia";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { useSpecialtyPage } from "@/hooks/useSpecialtyPage";
import { navigateTabs } from "@/lib/tabNavigation";

const ethics = "Imagens meramente ilustrativas de casos clínicos reais documentados. Os resultados variam conforme as características biológicas e o planejamento individual de cada paciente.";

export default function LentesPage() {
  const page = useSpecialtyPage("lentes");
  const [activeCase, setActiveCase] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const assets = siteConfig.specialtyAssets.lentes;
  const message = siteConfig.whatsappMessages[page.message];
  const items = [
    { title: "Translucidez do esmalte", copy: "A luz atravessa e retorna de forma sutil. A cerâmica é pensada em diálogo com o esmalte natural, não como uma superfície opaca." },
    { title: "Textura microscópica", copy: "Microtexturas e brilho controlado evitam o aspecto uniforme. Cada detalhe é desenvolvido com o laboratório Custom Smile." },
    { title: "Harmonia facial", copy: "Proporção, contorno e expressão são observados em conjunto. O objetivo é reconhecer você no sorriso." },
  ];
  return (
    <main className="specialty-page min-h-[100dvh] bg-[#FDFCFA] text-[#302d28]">
      <Navbar whatsappMessage={message} />
      <section data-nav-theme="light" className="relative overflow-hidden border-b border-[#E8DFD3] bg-[#FDFCFA]">
        <div className="mx-auto grid min-h-[650px] max-w-[1440px] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 pb-14 pt-32 sm:px-10 lg:px-[8vw] lg:py-24">
            <p className="specialty-label text-[#9a7845]">ALPHAVILLE · ESTÉTICA COM IDENTIDADE</p>
            <h1 className="mt-7 max-w-[680px] text-[clamp(3.5rem,7.4vw,7rem)] font-normal leading-[.88] tracking-[-.045em] text-[#292721]">
              Lentes que parecem <em className="font-light text-[#a7834e]">dentes,</em><br /> não lentes.
            </h1>
            <p className="mt-8 max-w-[480px] text-[13px] leading-[1.95] text-[#6c675e] sm:text-sm">{page.subheadline}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="specialty-link inline-flex min-h-14 items-center justify-center gap-3 bg-[#282722] px-7 text-[9px] font-semibold uppercase tracking-[.16em] text-[#fffdf9] hover:bg-[#a7834e]" href={whatsappLink(message)} target="_blank" rel="noreferrer">Conversar com a equipe <ArrowRight size={15} /></a>
              <a className="specialty-link inline-flex min-h-14 items-center justify-center gap-3 border border-[#cfc3b2] px-7 text-[9px] font-semibold uppercase tracking-[.16em] text-[#4d4941] hover:border-[#a7834e]" href="#anatomia">Conhecer o processo <ArrowDownRight size={14} /></a>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-[#817a70]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p>
          </div>
          <div className="flex items-center bg-[#f2eee7] p-6 sm:p-10">
            <figure className="w-full">
            <SpecialtyMedia src={assets.hero} alt="Curadoria estética e naturalidade do sorriso Raoni" expected="lentes-hero.jpg" loading="eager" className="aspect-[4/5] border border-[#d8ccbb]" placeholderClassName="bg-[#f2eee7] text-[#9b835f]" />
            <figcaption className="mt-4 flex items-end justify-between gap-4 border-t border-[#d8ccbb] pt-4 text-[9px] uppercase tracking-[.14em] text-[#82745f]">
              <span>Curadoria estética · Alphaville</span><span className="font-serif text-xl italic">01 / 03</span>
            </figcaption>
            </figure>
          </div>
        </div>
        <div className="grid border-t border-[#E8DFD3] sm:grid-cols-4">
          {page.pillars.map((text, index) => <div key={text} className="flex min-h-[74px] items-center gap-4 border-b border-[#E8DFD3] px-6 sm:min-h-[94px] sm:border-b-0 sm:px-7 lg:px-10"><span className="specialty-serif text-lg italic text-[#b8965a]">0{index + 1}</span><p className="text-[10px] leading-relaxed text-[#5f5a52]">{text}</p></div>)}
        </div>
      </section>

      <section className="bg-[#FDFCFA] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
          <p className="specialty-label text-[#9a7845]">INDICAÇÃO INDIVIDUAL</p>
          <h2 className="mt-4 max-w-2xl text-4xl leading-none sm:text-5xl">{page.identifyTitle}</h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#6c675e]">{page.identifyIntro}</p>
          <div className="mt-9 grid gap-7 sm:grid-cols-3">
            {page.cards.map(([title, copy]) => <article key={title} className="border-t border-[#E8DFD3] pt-5"><h3 className="text-2xl leading-tight">{title}</h3><p className="mt-3 text-xs leading-relaxed text-[#70695f]">{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section id="anatomia" className="scroll-mt-20 bg-[#F6F2EB] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-10 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-20">
          <div>
            <SpecialtyMedia src={assets.detail} alt="Detalhe de cerâmica dental e acabamento" expected="lentes-detalhe-ceramica.jpg" className="aspect-[4/5] bg-[#eae3d8]" placeholderClassName="bg-[#eae3d8] text-[#9b835f]" />
            <p className="mt-3 flex items-center gap-2 text-[9px] uppercase tracking-[.16em] text-[#82786a]"><Camera size={13} strokeWidth={1.3} /> Matéria, luz e acabamento</p>
          </div>
          <div className="py-2">
            <p className="specialty-label text-[#9a7845]">O DETALHE MUDA TUDO</p>
            <h2 className="mt-5 max-w-[540px] text-5xl font-normal leading-[.94] tracking-[-.04em] sm:text-7xl">Anatomia da <em className="font-light text-[#a7834e]">naturalidade.</em></h2>
            <p className="mt-6 max-w-lg text-sm leading-[1.9] text-[#6c675e]">Um resultado natural começa muito antes da cimentação: na conversa entre clínica, paciente e ceramista.</p>
            <div className="mt-9 border-t border-[#d9cfc1]">
              {items.map((item, index) => <article key={item.title} className="grid gap-3 border-b border-[#d9cfc1] py-5 sm:grid-cols-[52px_1fr] sm:gap-5"><span className="specialty-serif text-2xl italic text-[#b8965a]">0{index + 1}</span><div><h3 className="text-2xl font-normal leading-none text-[#37332c]">{item.title}</h3><p className="mt-2 max-w-lg text-xs leading-[1.85] text-[#70695f]">{item.copy}</p></div></article>)}
            </div>
            <p className="mt-5 text-[10px] uppercase tracking-[.13em] text-[#9a7845]">Desenvolvimento em parceria com Custom Smile</p>
          </div>
        </div>
      </section>

      {siteConfig.showLentesCases && (
        <section className="bg-[#FDFCFA] py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div><p className="specialty-label text-[#9a7845]">COMPARADOR INTERATIVO</p><h2 className="mt-4 max-w-2xl text-5xl font-normal leading-[.92] sm:text-7xl">O cuidado está no <em className="italic text-[#a7834e]">processo.</em></h2></div>
              <div className="flex gap-2" role="tablist" aria-label="Selecionar caso clínico de lentes">
                {assets.cases.map((item, index) => <button key={item.id} id={`lentes-case-tab-${item.id}`} role="tab" aria-controls={`lentes-case-panel-${item.id}`} aria-selected={activeCase === index} tabIndex={activeCase === index ? 0 : -1} onClick={() => setActiveCase(index)} onKeyDown={event => navigateTabs(event, index, assets.cases.length, setActiveCase)} className={`specialty-tab border-b px-3 py-3 text-[9px] uppercase tracking-[.16em] ${activeCase === index ? "text-[#8f7040]" : "border-[#ded5c9] text-[#81796d]"}`}>Caso 0{index + 1}</button>)}
              </div>
            </div>
            <p className="mb-8 max-w-xl text-xs leading-[1.9] text-[#777066]">A indicação e os resultados dependem da avaliação clínica individual. Nenhuma imagem de caso é exibida sem um par válido e autorizado.</p>
            {assets.cases[activeCase] && <div id={`lentes-case-panel-${assets.cases[activeCase].id}`} role="tabpanel" aria-labelledby={`lentes-case-tab-${assets.cases[activeCase].id}`} className="max-w-[860px]"><BeforeAfter key={assets.cases[activeCase].id} item={assets.cases[activeCase]} ethicalNote={ethics} /></div>}
          </div>
        </section>
      )}

      <section className="overflow-hidden border-y border-[#e7dfd3] bg-[#eee8de] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div className="relative">
            <span className="absolute -left-3 -top-10 specialty-serif text-8xl leading-none text-[#c8b79e]/70 sm:-left-10 sm:text-[180px]">“</span>
            <div className="relative z-10">
              <p className="specialty-label text-[#9a7845]">UM PRINCÍPIO DE CUIDADO</p>
              <blockquote className="mt-5 max-w-[570px] specialty-serif text-4xl leading-[1.05] text-[#38332b] sm:text-6xl">“Preservar primeiro. Experimentar antes de decidir.”</blockquote>
              <p className="mt-5 max-w-md text-xs leading-[1.9] text-[#70685e]">Princípio institucional de planejamento: mínima intervenção quando indicada e possibilidade de Test-Drive do Sorriso antes de decisões definitivas.</p>
            </div>
          </div>
          <div className="grid items-center gap-8 sm:grid-cols-[.7fr_1.3fr]">
            <div className="mx-auto w-full max-w-[265px]"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials} /></div>
            <div className="border-l border-[#c9bba7] pl-6 sm:pl-9">
              <p className="specialty-label text-[#9a7845]">PROFISSIONAL EM DESTAQUE</p>
              <h2 className="mt-4 text-4xl font-normal leading-[.95] sm:text-5xl">{page.shortName}</h2>
              <p className="mt-3 text-[9px] uppercase tracking-[.15em] text-[#91784f]">{page.cro}</p>
              <p className="mt-5 text-xs leading-[1.9] text-[#6e685e]">{page.approvedBio ?? "A avaliação considera a saúde bucal, a mordida e a estrutura dental antes de conversar sobre possibilidades e limites."}</p>
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="specialty-link mt-6 inline-flex items-center gap-3 border-b border-[#aa8b58] pb-2 text-[9px] font-semibold uppercase tracking-[.15em] text-[#7d633c]">Agendar conversa <MoveRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FDFCFA] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-9 px-5 sm:px-10 md:grid-cols-[.65fr_1.35fr] md:items-center">
          <div><p className="specialty-label text-[#9a7845]">CAMINHO PERSONALIZADO</p><h2 className="mt-4 text-4xl leading-none sm:text-5xl">Do primeiro desenho à prova final.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {page.steps.map(([title, copy], index) => <article key={title} className="border-t border-[#d8ccbb] py-4"><p className="specialty-serif text-2xl italic text-[#b8965a]">0{index + 1}</p><h3 className="mt-1 text-2xl font-normal">{title}</h3><p className="mt-2 text-xs leading-[1.8] text-[#70695f]">{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F2EB] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><p className="specialty-label text-[#9a7845]">PLANEJAMENTO TRANSPARENTE</p><h2 className="mt-4 text-4xl leading-[.95] sm:text-5xl">{page.investmentTitle}</h2></div>
          <div><p className="text-sm leading-[1.9] text-[#68635b]">{page.investmentText}</p><p className="mt-5 flex items-start gap-2 text-[10px] leading-relaxed text-[#877a67]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#9c7c49]" />Indicação, etapas e manutenção são definidos após avaliação; resultados e prazos não são garantidos.</p></div>
        </div>
      </section>

      <section className="bg-[#FDFCFA] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <div><p className="specialty-label text-[#9a7845]">DÚVIDAS FREQUENTES</p><h2 className="mt-5 text-5xl leading-[.92] sm:text-6xl">Mais clareza, antes da escolha.</h2></div>
          <div className="border-t border-[#e1d9ce]">{page.faqs.map(([question, answer], index) => <div key={question} className="border-b border-[#e1d9ce]"><h3><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span className="text-xl leading-tight text-[#413c34]">{question}</span><ChevronDown size={17} className={`shrink-0 text-[#9a7845] transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button></h3>{openFaq === index && <p className="max-w-2xl pb-5 pr-8 text-xs leading-[1.9] text-[#70695f]">{answer}</p>}</div>)}</div>
        </div>
      </section>

      <ClinicVideo />
      <Contact pageOrigin="lentes" initialInterest={page.interest} whatsappMessage={message} />
      <Footer />
      <FloatingWhatsApp message={message} />
    </main>
  );
}
