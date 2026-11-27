import { ArrowRight, Check, ClipboardList, ScanLine, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { useLocale } from "@/i18n/useLocale";

const icons = [ScanLine, ClipboardList, Sparkles, Check];
export function BeforeAfter() {
  const { copy } = useLocale();
  const section = copy.homeSections.custom;
  return <section id="custom-smile" data-nav-theme="light" className="relative overflow-hidden bg-[#E8DDD1] py-20 text-[#2E241C] md:py-28">
    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-20 h-[520px] w-[520px] rounded-full border border-[#8C735B]/15"/><div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-4 h-[390px] w-[390px] rounded-full border border-[#8C735B]/15"/>
    <div className="relative mx-auto max-w-7xl px-5 md:px-10">
      <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"><FadeIn><p className="mb-5 text-[10px] font-semibold uppercase tracking-[.23em] text-[#8C735B]">{section.eyebrow}</p><h2 className="specialty-serif max-w-xl text-5xl leading-[.98] tracking-[-.04em] text-[#2E241C] md:text-7xl">{section.title}</h2><p className="mt-6 max-w-lg text-sm leading-[1.95] text-[#5C4E42]">{section.intro}</p></FadeIn>
        <div className="space-y-6">{section.rows.map(([title, text], i) => <FadeIn key={title} delay={i * .07} direction="left"><div className="grid grid-cols-[36px_1fr] gap-4 border-b border-[#D6C7B7] pb-5"><span className="specialty-serif text-2xl italic text-[#B8965A]">0{i + 1}</span><div><h3 className="mb-2 text-xl text-[#2E241C]">{title}</h3><p className="max-w-lg text-sm leading-[1.85] text-[#5C4E42]">{text}</p></div></div></FadeIn>)}</div>
      </div>
      <div className="mt-16 border-t border-[#D6C7B7] pt-8 md:mt-24"><FadeIn><div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><p className="text-[9px] uppercase tracking-[.22em] text-[#8C735B]">{section.journeyEyebrow}</p><h3 className="mt-3 specialty-serif text-4xl italic text-[#2E241C] md:text-5xl">{section.journeyTitle}</h3></div><p className="max-w-sm text-xs leading-relaxed text-[#5C4E42]">{section.journeyIntro}</p></div></FadeIn>
        <div className="grid gap-0 md:grid-cols-4">{section.steps.map(([title, text], i) => { const Icon = icons[i]; return <FadeIn key={title} delay={i * .07}><article className="relative border-t border-[#8C735B]/55 py-6 pr-5 md:min-h-[205px]"><span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-[#B8965A]"/><div className="mb-4 flex items-center justify-between"><span className="text-[10px] tracking-[.2em] text-[#8C735B]">0{i + 1}.</span><Icon size={18} strokeWidth={1.2} className="text-[#8C735B]"/></div><h4 className="mb-2 max-w-[210px] text-lg leading-snug text-[#2E241C]">{title}</h4><p className="text-xs leading-[1.8] text-[#5C4E42]">{text}</p>{i < section.steps.length - 1 && <ArrowRight aria-hidden="true" size={14} className="absolute right-4 top-[-7px] hidden translate-x-1/2 text-[#8C735B]/70 md:block"/>}</article></FadeIn>; })}</div>
      </div>
    </div>
  </section>;
}
