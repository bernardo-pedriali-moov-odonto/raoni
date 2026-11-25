import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleDot, HeartHandshake, Layers3, MapPin, ScanLine, ShieldCheck } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { TeamPortrait } from "@/components/TeamPortrait";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import type { LeadPageOrigin } from "@shared/leads";
import { captureAttribution } from "@/lib/attribution";

type LandingSlug = Exclude<LeadPageOrigin, "home">;
const iconSet = [ScanLine, HeartHandshake, Layers3, MapPin];

export default function SpecialtyLanding({ slug }: { slug: LandingSlug }) {
  const page = siteConfig.landingPages[slug];
  const message = siteConfig.whatsappMessages[page.message];
  const clinicianBio = siteConfig.team.find((person) => person.cro === page.cro)?.bio;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const hasCases = siteConfig.showCases;

  useEffect(() => {
    captureAttribution();
    document.title = page.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = page.description;
    return () => {
      document.title = `Raoni Odontologia Estética | Reabilitação Oral em Alphaville`;
      if (description) description.content = "Reabilitação oral e próteses com aparência natural em Alphaville, Barueri. Planejamento integrado entre a Raoni Odontologia Estética e o laboratório Custom Smile.";
    };
  }, [page.description, page.title]);

  const scrollTo = (id: string) => {
    if (id === "contact") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };
  const faqList = useMemo(() => page.faqs, [page.faqs]);

  return (
    <main className="min-h-[100dvh] font-sans">
      <Navbar whatsappMessage={message} />
      <section className="relative isolate flex min-h-[720px] items-end overflow-hidden bg-[#18181a] pb-14 pt-36 text-[#faf8f5] md:min-h-[790px] md:items-center md:pb-0">
        <div className="absolute inset-0 -z-20">
          <img src="/images/clinica-planejamento.jpg" alt="" className="h-full w-full object-cover opacity-30" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#18181a]/95 via-[#18181a]/80 to-[#18181a]/25" />
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <FadeIn className="max-w-3xl pb-5">
            <p className="mb-6 text-[9px] font-semibold uppercase tracking-[.24em] text-[#d4b87a]">{page.eyebrow}</p>
            <h1 className="max-w-3xl text-balance font-sans text-5xl font-medium leading-[1.02] tracking-[-.045em] text-[#faf8f5] sm:text-6xl lg:text-[76px]">{page.headline}</h1>
            <p className="mt-7 max-w-2xl text-sm leading-[1.9] text-[#e0dbd2] md:text-base">{page.subheadline}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#b8965a] px-7 text-[10px] font-semibold uppercase tracking-[.15em] text-[#18181a] transition-colors hover:bg-[#d4b87a]">Conversar pelo WhatsApp <ArrowRight size={15} /></a>
              <button type="button" onClick={() => scrollTo("contact")} className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/35 px-7 text-[10px] font-semibold uppercase tracking-[.15em] text-[#faf8f5] hover:bg-white/10">Solicitar avaliação <ArrowDown size={14} /></button>
            </div>
            <p className="mt-4 max-w-xl text-[10px] leading-relaxed text-[#d1cbc1]">Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.</p>
          </FadeIn>
          <FadeIn direction="left" delay={0.15} className="hidden lg:block">
            <div className="ml-auto max-w-[410px] border border-white/15 bg-[#18181a]/65 p-7 backdrop-blur-sm">
              <span className="editorial-label text-[#d4b87a]">CUIDADO EM ALPHAVILLE</span>
              <p className="mt-5 display-serif text-3xl leading-tight text-[#faf8f5]">Uma conversa clara é o primeiro passo para decidir com tranquilidade.</p>
              <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5 text-[10px] uppercase tracking-[.14em] text-[#d4b87a]"><MapPin size={15} /> Em frente ao Iguatemi Alphaville</div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-[#e2d9ce] bg-[#faf8f5]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#e2d9ce] px-5 md:grid-cols-4 md:divide-y-0 md:px-10">
          {page.pillars.map((pillar, index) => {
            const Icon = iconSet[index] || CircleDot;
            return <div key={pillar} className="flex min-h-[130px] items-center gap-3 px-3 py-6 sm:px-5 md:min-h-[150px] md:px-7"><Icon className="shrink-0 text-[#9e7d44]" size={19} strokeWidth={1.4} /><p className="text-xs leading-[1.6] text-[#4f4a43]">{pillar}</p></div>;
          })}
        </div>
      </section>

      <section className="bg-[#f2ede6] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <FadeIn className="mb-12 max-w-3xl">
            <span className="editorial-label">QUANDO PROCURAR</span>
            <h2 className="section-title mt-5">{page.identifyTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#5c574f]">{page.identifyIntro}</p>
          </FadeIn>
          <div className={`grid gap-3 ${page.cards.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {page.cards.map(([title, copy], index) => (
              <FadeIn key={title} delay={index * 0.05}>
                <article className="flex h-full min-h-[215px] flex-col border border-[#e2d9ce] bg-[#faf8f5] p-6 md:p-8">
                  <span className="mb-7 flex h-10 w-10 items-center justify-center border border-[#b8965a]/50 text-[#9e7d44]"><Check size={17} strokeWidth={1.5} /></span>
                  <h3 className="font-serif text-xl leading-snug text-[#282521]">{title}</h3>
                  <p className="mt-3 text-xs leading-[1.85] text-[#6d665d]">{copy}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#18181a] py-24 text-[#f5f2ec] md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <FadeIn>
            <span className="text-[9px] font-semibold uppercase tracking-[.22em] text-[#d4b87a]">DIFERENCIAL RAONI + CUSTOM SMILE</span>
            <h2 className="mt-6 display-serif text-5xl leading-[.98] text-[#f5f2ec] md:text-6xl">{page.darkTitle}</h2>
          </FadeIn>
          <FadeIn direction="left">
            <div className="border-l border-[#b8965a] pl-6 md:pl-10">
              <p className="text-base leading-[1.9] text-[#d1cbc1]">{page.darkText}</p>
              <a href="/#custom-smile" className="mt-7 inline-flex items-center gap-3 border-b border-[#b8965a]/70 pb-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#d4b87a] hover:text-white">Conheça a integração clínica e laboratório <ArrowRight size={13} /></a>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.7fr_1.3fr]">
          <FadeIn className="lg:sticky lg:top-32 lg:self-start">
            <span className="editorial-label">JORNADA DE CUIDADO</span>
            <h2 className="section-title mt-5">Cada etapa, <span className="display-serif italic text-[#9e7d44]">bem explicada.</span></h2>
            <p className="mt-5 text-sm leading-[1.9] text-[#5c574f]">O plano depende da avaliação e pode ser ajustado conforme a resposta clínica e suas prioridades.</p>
          </FadeIn>
          <div className="border-t border-[#e2d9ce]">
            {page.steps.map(([title, description], index) => (
              <FadeIn key={title} delay={index * 0.04}>
                <article className="grid gap-3 border-b border-[#e2d9ce] py-6 sm:grid-cols-[74px_1fr] sm:gap-6 md:py-8">
                  <p className="display-serif text-3xl text-[#b8965a]">{String(index + 1).padStart(2, "0")}</p>
                  <div><h3 className="font-serif text-xl text-[#282521]">{title}</h3><p className="mt-2 max-w-2xl text-sm leading-[1.85] text-[#6d665d]">{description}</p></div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f2ede6] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[.72fr_1.28fr] md:items-center md:px-10">
          <FadeIn><div className="mx-auto max-w-[330px]"><TeamPortrait name={page.clinician} image={page.image} initials={page.initials} /></div></FadeIn>
          <FadeIn direction="left">
            <div className="max-w-2xl">
              <span className="editorial-label">PROFISSIONAL EM DESTAQUE</span>
              <h2 className="mt-5 display-serif text-5xl leading-[1.02] text-[#1e1d1b]">{page.shortName}</h2>
              <p className="mt-4 text-[10px] uppercase tracking-[.16em] text-[#8a6d4b]">{page.cro} <span className="mx-2 text-[#b8965a]">/</span> {page.role}</p>
              {clinicianBio && !clinicianBio.startsWith("[") && <p className="mt-5 text-sm leading-[1.95] text-[#5c574f]">{clinicianBio}</p>}
              <p className="mt-7 text-sm leading-[1.95] text-[#5c574f]">Atendimento próximo e transparente, com espaço para perguntas, explicação das possibilidades e decisões compartilhadas. O cuidado é planejado de acordo com a avaliação clínica e a realidade de cada pessoa.</p>
              <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 bg-[#18181a] px-6 py-4 text-[9px] font-semibold uppercase tracking-[.15em] text-white hover:bg-[#9e7d44]">Conversar sobre uma avaliação <ArrowRight size={14} /></a>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <FadeIn className="grid gap-8 border border-[#e2d9ce] bg-[#f2ede6] p-7 md:grid-cols-[.65fr_1.35fr] md:items-center md:p-12">
            <div><span className="editorial-label">TRANSPARÊNCIA</span><h2 className="mt-4 display-serif text-4xl leading-tight text-[#1e1d1b]">{page.investmentTitle}</h2></div>
            <div><p className="text-sm leading-[1.95] text-[#5c574f]">{page.investmentText}</p><p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#8a6d4b]"><ShieldCheck size={15} className="mt-0.5 shrink-0" /> Nenhum resultado ou prazo é garantido; indicação, etapas e manutenção dependem de avaliação individual.</p></div>
          </FadeIn>
        </div>
      </section>

      <ClinicVideo />

      {hasCases && siteConfig.authorizedCases.length > 0 && (
        <section className="bg-[#f2ede6] py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <p className="editorial-label">CASOS CLÍNICOS AUTORIZADOS</p>
            <h2 className="mt-4 display-serif text-4xl">Casos conduzidos com cuidado e planejamento.</h2>
            <div className="mt-9 grid gap-4 md:grid-cols-2">{siteConfig.authorizedCases.map((caseItem) => <article key={caseItem.title} className="border border-[#e2d9ce] bg-[#faf8f5]"><img src={caseItem.image} alt={caseItem.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" /><div className="p-6"><h3 className="font-serif text-xl">{caseItem.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#6d665d]">{caseItem.description}</p></div></article>)}</div>
          </div>
        </section>
      )}

      <section className="bg-[#faf8f5] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
          <FadeIn className="lg:sticky lg:top-28 lg:self-start"><span className="editorial-label">DÚVIDAS FREQUENTES</span><h2 className="section-title mt-5">Decisões melhores começam com <span className="display-serif italic text-[#9e7d44]">clareza.</span></h2><p className="mt-5 max-w-sm text-sm leading-[1.9] text-[#5c574f]">A equipe conversa sobre possibilidades e limites antes de qualquer plano.</p><a href="#contact" className="mt-7 inline-flex border-b border-[#b8965a] pb-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#8a6d4b]">Falar com a equipe</a></FadeIn>
          <div className="border-t border-[#e2d9ce]">
            {faqList.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return <FadeIn key={question} delay={index * 0.03}><div className="border-b border-[#e2d9ce]"><h3><button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-6 py-6 text-left"><span className="font-serif text-lg leading-snug text-[#282521] md:text-xl">{question}</span><ChevronDown size={18} className={`shrink-0 text-[#9e7d44] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} /></button></h3>{isOpen && <p className="pb-6 pr-10 text-sm leading-[1.9] text-[#6d665d]">{answer}</p>}</div></FadeIn>;
            })}
          </div>
        </div>
      </section>

      <Contact pageOrigin={slug} initialInterest={page.interest} whatsappMessage={message} />
      <Footer />
      <FloatingWhatsApp message={message} />
    </main>
  );
}
