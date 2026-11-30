import { ArrowUpRight, CircleHelp, RotateCcw, Utensils, Waves } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappLink } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp } from "@/i18n/translations";

const icons = [RotateCcw, Utensils, Waves, CircleHelp];
export function Experience() {
  const { copy, locale } = useLocale();
  const section = copy.homeSections.experience;
  const scheduleMessage = localizedWhatsApp(locale, "default");
  return <section id="rehabilitation" data-nav-theme="light" className="bg-[#F3ECE4] py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1.1fr_.7fr] md:items-end"><FadeIn><span className="editorial-label">{section.eyebrow}</span><h2 className="section-title mt-5 max-w-3xl text-[#2E241C]">{section.title}</h2></FadeIn><FadeIn delay={.1}><p className="max-w-md text-sm leading-[1.9] text-[#5C4E42] md:justify-self-end">{section.intro}</p></FadeIn></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{section.cards.map(([title, text], i) => { const Icon = icons[i]; return <FadeIn key={title} delay={i * .06} className="h-full"><article className="group flex h-full min-h-[250px] flex-col border border-[#D6C7B7] bg-[#FAF8F5] p-6 transition-colors duration-300 hover:border-[#8C735B] md:p-7"><span className="mb-8 flex h-11 w-11 items-center justify-center border border-[#D6C7B7] text-[#8C735B] transition-colors group-hover:bg-[#8C735B] group-hover:text-[#FAF8F5]"><Icon size={19} strokeWidth={1.4}/></span><h3 className="mb-3 text-lg leading-snug text-[#2E241C]">{title}</h3><p className="flex-1 text-xs leading-[1.85] text-[#6E5D4E]">{text}</p><a href={whatsappLink(scheduleMessage)} target="_blank" rel="noopener noreferrer" className="booking-pop mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#8C735B] opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100">{copy.homeSections.faq.link}<ArrowUpRight size={12}/></a></article></FadeIn>; })}</div>
    </div>
  </section>;
}
