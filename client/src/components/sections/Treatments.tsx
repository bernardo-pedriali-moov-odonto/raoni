import { ArrowUpRight, Activity, AlignCenter, CircleDot, Layers3, SmilePlus } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappLink } from "@/config/siteConfig";

const supporting = [
  { icon: CircleDot, title: "Implantes dentários e próteses sobre implante", description: "Reposição de dentes ausentes com estabilidade mastigatória e próteses personalizadas pelo laboratório Custom Smile.", message: siteConfig.whatsappMessages.implantes },
  { icon: SmilePlus, title: "Facetas cerâmicas e lentes de contato dental", description: "Laminados planejados com cor, textura e translucidez naturais, longe do aspecto artificial.", message: siteConfig.whatsappMessages.facetas },
  { icon: AlignCenter, title: "Alinhadores transparentes", description: "Alinhamento discreto e confortável, inclusive como preparo para reabilitações mais conservadoras.", message: siteConfig.whatsappMessages.alinhadores },
  { icon: Activity, title: "Endodontia e clínica integrada", description: "Preservação da estrutura dentária com tecnologia moderna, conforto e planejamento cuidadoso.", message: siteConfig.whatsappMessages.endodontia },
];

export function Treatments() {
  return (
    <section id="treatments" data-nav-theme="light" className="bg-[#faf8f5] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <FadeIn className="mb-12 max-w-3xl md:mb-16"><span className="editorial-label">TRATAMENTOS</span><h2 className="section-title mt-5 text-[#1e1d1b]">Tratamentos planejados para durar e respeitar a sua <span className="display-serif italic text-[#9e7d44]">naturalidade.</span></h2><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#5c574f]">Um plano construído a partir da sua saúde bucal, das suas prioridades e do que é clinicamente indicado para o seu caso.</p></FadeIn>
        <div className="grid gap-3 lg:grid-cols-[1.03fr_.97fr]">
          <FadeIn direction="right">
            <article className="flex h-full min-h-[420px] flex-col justify-between bg-[#18181a] p-7 text-[#f5f2ec] md:p-10">
              <div>
                <span className="mb-12 flex h-12 w-12 items-center justify-center border border-[#d4b87a]/50 text-[#d4b87a]"><Layers3 size={20} strokeWidth={1.2} /></span>
                <p className="mb-4 text-[9px] uppercase tracking-[.22em] text-[#d4b87a]">CUIDADO INTEGRADO</p>
                <h3 className="max-w-xl display-serif text-4xl leading-[1.02] text-[#f5f2ec] md:text-5xl">Reabilitação oral completa e casos complexos</h3>
                <p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#b5afa6]">Planejamento multidisciplinar para reconstrução da mordida, substituição de próteses antigas e tratamento de disfunções mandibulares, unindo função mastigatória e estética natural.</p>
              </div>
              <a href={whatsappLink(siteConfig.whatsappMessages.reabilitacao)} target="_blank" rel="noreferrer" className="mt-10 inline-flex w-fit items-center gap-3 border-b border-[#d4b87a]/70 pb-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#d4b87a] hover:text-white">Conversar sobre este tratamento <ArrowUpRight size={14} /></a>
            </article>
          </FadeIn>
          <div className="grid gap-3 sm:grid-cols-2">
            {supporting.map(({ icon: Icon, title, description, message }, i) => (
              <FadeIn key={title} delay={i * 0.06}>
                <article className="flex h-full min-h-[205px] flex-col border border-[#e2d9ce] bg-white p-6 transition-colors hover:border-[#b8965a] md:p-7">
                  <Icon size={20} strokeWidth={1.3} className="mb-6 text-[#9e7d44]" aria-hidden="true" />
                  <h3 className="mb-2 font-serif text-lg leading-snug text-[#1e1d1b]">{title}</h3>
                  <p className="mb-6 flex-1 text-xs leading-[1.8] text-[#6d665d]">{description}</p>
                  <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-[9px] font-semibold uppercase tracking-[.14em] text-[#8a6d4b] hover:text-[#1e1d1b]">Conversar sobre este tratamento <ArrowUpRight size={12} /></a>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
