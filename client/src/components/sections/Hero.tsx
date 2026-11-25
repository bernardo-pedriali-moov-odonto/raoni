import { ArrowDown, ArrowUpRight, Check, ScanLine, Sparkles, Workflow } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const trustItems = [
  { icon: Workflow, text: <>Integração clínica + laboratório<br />Custom Smile</> },
  { icon: ScanLine, text: <>Planejamento digital<br />com decisões compartilhadas</> },
  { icon: Check, text: <>Alameda Grajaú, 614<br />Alphaville, Barueri</> },
];

export function Hero() {
  return (
    <section id="hero" data-nav-theme="light" className="relative overflow-hidden bg-[#faf8f5] pt-28 md:pt-32">
      <div aria-hidden="true" className="absolute inset-0 bg-[url('/images/clinica-planejamento.jpg')] bg-cover bg-center opacity-25 md:hidden" />
      <div className="relative mx-auto grid min-h-[660px] max-w-[1440px] items-center gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-[1fr_.92fr] lg:gap-12 lg:px-14 lg:pb-16">
        <div className="relative z-10 py-8 lg:py-16">
          <FadeIn><p className="editorial-label mb-6 flex items-center gap-3"><span className="h-px w-8 bg-[#b8965a]" /> ALPHAVILLE · REABILITAÇÃO ORAL & ESTÉTICA</p></FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="max-w-[760px] text-[clamp(2.6rem,4.8vw,4.6rem)] font-normal leading-[.99] tracking-[-.055em] text-[#1e1d1b]">
              Reabilitação oral e próteses com <span className="display-serif italic text-[#9e7d44]">aparência natural</span>, <span className="ml-[0.1em]">inclusive</span> em casos complexos.
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="mt-7 max-w-[540px] text-[15px] leading-[1.9] text-[#5c574f] md:text-base">
              Na Raoni Odontologia Estética, nossa equipe clínica trabalha em integração direta com o laboratório Custom Smile para planejar cada detalhe de forma, cor, textura e mastigação do seu sorriso.
            </p>
          </FadeIn>
          <FadeIn delay={0.24} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contact" className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#18181a] px-7 text-[10px] font-semibold uppercase tracking-[.17em] text-[#f5f2ec] transition-colors hover:bg-[#b8965a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8965a]">
              Agendar minha avaliação <ArrowUpRight size={15} />
            </a>
            <a href="#custom-smile" className="inline-flex min-h-14 items-center justify-center gap-3 border border-[#d8cfc3] px-7 text-[10px] font-semibold uppercase tracking-[.14em] text-[#34312d] transition hover:border-[#b8965a] hover:text-[#8a6d4b]">
              Como funciona o planejamento <ArrowDown size={14} />
            </a>
          </FadeIn>
          <FadeIn delay={0.32}>
            <div className="mt-12 grid gap-4 border-t border-[#e2d9ce] pt-6 sm:grid-cols-3">
              {trustItems.map(({ icon: Icon, text }, index) => (
                <div key={index} className="flex items-start gap-3 text-[10px] leading-relaxed text-[#5c574f]">
                  <Icon size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-[#a1824e]" aria-hidden="true" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
        <FadeIn direction="left" delay={0.12} className="relative hidden md:block lg:-mr-14">
          <figure className="relative h-[420px] overflow-hidden bg-[#e8e1d8] sm:h-[560px] lg:h-[720px]">
            <img src="/images/clinica-planejamento.jpg" alt="Sala de planejamento e diagnóstico da Raoni Odontologia Estética" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181a]/50 via-transparent to-transparent" />
            <figcaption className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 text-[#f5f2ec] md:p-9">
              <div><p className="mb-2 text-[9px] uppercase tracking-[.22em] text-[#d4b87a]">Planejamento individualizado</p><p className="display-serif text-3xl italic">Cada detalhe importa.</p></div>
              <span className="mb-1 flex h-10 w-10 items-center justify-center border border-white/40 rounded-full"><Sparkles size={16} strokeWidth={1.2} /></span>
            </figcaption>
          </figure>
          <div className="absolute -left-4 top-10 hidden bg-[#faf8f5] px-5 py-4 shadow-[0_12px_34px_rgba(24,24,26,.12)] sm:block lg:-left-8">
            <p className="text-[9px] uppercase tracking-[.2em] text-[#8a6d4b]">Cuidado coordenado</p>
            <p className="mt-1 display-serif text-2xl text-[#1e1d1b]">Da escuta à finalização</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
