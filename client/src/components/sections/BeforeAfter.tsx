import { ArrowRight, Check, ClipboardList, ScanLine, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const steps = [
  { number: "01", icon: ScanLine, title: "Escuta e diagnóstico digital", copy: "Avaliação aprofundada, escaneamento e exames digitais para mapear função e estética." },
  { number: "02", icon: ClipboardList, title: "Planejamento integrado", copy: "Equipe clínica e laboratório Custom Smile alinham estrutura, cor, formato e cronograma." },
  { number: "03", icon: Sparkles, title: "Provisórios e provas estéticas", copy: "Conforto mastigatório e naturalidade são validados com a sua participação." },
  { number: "04", icon: Check, title: "Finalização e acompanhamento", copy: "Instalação definitiva, acabamento natural e orientações para manutenção." },
];

export function BeforeAfter() {
  return (
    <section id="custom-smile" data-nav-theme="dark" className="relative overflow-hidden bg-[#18181a] py-24 text-[#f5f2ec] md:py-32">
      <div className="pointer-events-none absolute -right-24 -top-20 h-[520px] w-[520px] rounded-full border border-[#d4b87a]/10" />
      <div className="pointer-events-none absolute -right-8 -top-4 h-[390px] w-[390px] rounded-full border border-[#d4b87a]/10" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
          <FadeIn>
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[.23em] text-[#d4b87a]">O DIFERENCIAL RAONI</p>
            <h2 className="max-w-xl text-5xl font-normal leading-[.98] tracking-[-.04em] text-[#f5f2ec] md:text-7xl">Clínica e laboratório trabalhando <span className="display-serif italic text-[#d4b87a]">juntos desde o primeiro dia.</span></h2>
            <p className="mt-7 max-w-lg text-sm leading-[1.95] text-[#b5afa6]">Quando clínica e laboratório atuam desconectados, nuances de forma, cor e encaixe podem se perder entre etapas. A integração direta com o Custom Smile aproxima quem planeja de quem confecciona — e torna cada decisão mais clara.</p>
          </FadeIn>
          <div className="space-y-7">
            {[
              ["Personalização de forma, cor e textura", "A prótese é planejada em harmonia com o rosto, a linha do sorriso e a translucidez natural do esmalte."],
              ["Precisão funcional na mastigação", "A etapa clínica — implantes, preparos e oclusão — é alinhada à confecção protética, especialmente importante em casos complexos."],
              ["Você participa das decisões estéticas", "Provas e provisórios planejados permitem validar conforto e aparência antes da finalização."],
            ].map(([title, copy], i) => (
              <FadeIn key={title} delay={i * 0.08} direction="left">
                <div className="grid grid-cols-[36px_1fr] gap-4 border-b border-white/10 pb-6">
                  <span className="display-serif text-2xl italic text-[#d4b87a]">0{i + 1}</span>
                  <div><h3 className="mb-2 font-serif text-xl text-[#f5f2ec]">{title}</h3><p className="max-w-lg text-sm leading-[1.85] text-[#b5afa6]">{copy}</p></div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
        <div className="mt-20 border-t border-white/15 pt-9 md:mt-28">
          <FadeIn><div className="mb-9 flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><p className="text-[9px] uppercase tracking-[.22em] text-[#d4b87a]">UM CAMINHO COMPARTILHADO</p><h3 className="mt-3 display-serif text-4xl italic text-[#f5f2ec] md:text-5xl">Quatro etapas, sem surpresas.</h3></div><p className="max-w-sm text-xs leading-relaxed text-[#b5afa6]">O plano é individual. A sequência abaixo orienta o processo e pode variar conforme a avaliação clínica.</p></div></FadeIn>
          <div className="grid gap-0 md:grid-cols-4">
            {steps.map(({ number, icon: Icon, title, copy }, i) => (
              <FadeIn key={number} delay={i * 0.08}>
                <article className="relative border-t border-[#d4b87a]/55 py-7 pr-6 md:min-h-[205px]">
                  <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-[#d4b87a]" />
                  <div className="mb-5 flex items-center justify-between"><span className="text-[10px] tracking-[.2em] text-[#d4b87a]">{number}.</span><Icon size={18} strokeWidth={1.2} className="text-[#d4b87a]" /></div>
                  <h4 className="mb-2 max-w-[210px] font-serif text-lg leading-snug text-[#f5f2ec]">{title}</h4>
                  <p className="text-xs leading-[1.8] text-[#b5afa6]">{copy}</p>
                  {i < steps.length - 1 && <ArrowRight aria-hidden="true" size={14} className="absolute right-4 top-[-7px] hidden translate-x-1/2 text-[#d4b87a]/70 md:block" />}
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
