import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappLink } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp } from "@/i18n/translations";

function ExperienceIcon({ index }: { index: number }) {
  const base = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.45,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (index === 0) {
    // Troca de coroas ou próteses antigas — coroa dental com brilho de renovação
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          {...base}
          d="M8 7.5c1.4 0 2.2.8 4 .8s2.6-.8 4-.8c2.2 0 3.2 1.8 2.7 4.2-.5 2.3-1.6 5.8-3 6.5-.9.4-1.4-2.8-3.7-2.8s-2.8 3.2-3.7 2.8c-1.4-.7-2.5-4.2-3-6.5-.5-2.4.5-4.2 2.7-4.2Z"
        />
        <path {...base} d="M6.1 11.3c1.8.8 3.8 1.1 5.9 1.1s4.1-.3 5.9-1.1" />
        <path {...base} d="M19 3.5v3M17.5 5h3" />
      </svg>
    );
  }

  if (index === 1) {
    // Dentes ausentes ou dificuldade para mastigar — implante dentário (coroa + pino)
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          {...base}
          d="M8.5 3.5c1.3 0 2 .7 3.5.7s2.2-.7 3.5-.7c1.9 0 2.8 1.5 2.4 3.4-.3 1.4-1 2.9-2.1 3.6H8.2c-1.1-.7-1.8-2.2-2.1-3.6-.4-1.9.5-3.4 2.4-3.4Z"
        />
        <path {...base} d="M9.5 10.5v2h5v-2" />
        <path {...base} d="M10 12.5l.6 7a1.4 1.4 0 0 0 2.8 0l.6-7" />
        <path {...base} d="M9.9 15h4.2M10.3 17.4h3.4" />
      </svg>
    );
  }

  if (index === 2) {
    // Dor na mandíbula ou na mordida — mandíbula, articulação (ATM) e oclusão
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle {...base} cx="5.2" cy="7.5" r="1.7" />
        <circle {...base} cx="18.8" cy="7.5" r="1.7" />
        <path {...base} d="M5.2 9.2v2.1c0 5 3 8.7 6.8 8.7s6.8-3.7 6.8-8.7V9.2" />
        <path {...base} d="M8 11.8c1.2 1 2.6 1.5 4 1.5s2.8-.5 4-1.5" />
        <path {...base} d="M8.5 15c1 .8 2.2 1.2 3.5 1.2s2.5-.4 3.5-1.2" />
      </svg>
    );
  }

  // Receio de repetir uma experiência ruim — acolhimento, escuta e confiança
  return <HeartHandshake size={20} strokeWidth={1.45} aria-hidden="true" />;
}

export function Experience() {
  const { copy, locale } = useLocale();
  const section = copy.homeSections.experience;
  const scheduleMessage = localizedWhatsApp(locale, "default");
  return <section id="rehabilitation" data-nav-theme="light" className="bg-[#F3ECE4] py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1.1fr_.7fr] md:items-end"><FadeIn><span className="editorial-label">{section.eyebrow}</span><h2 className="section-title mt-5 max-w-3xl text-[#2E241C]">{section.title}</h2></FadeIn><FadeIn delay={.1}><p className="max-w-md text-sm leading-[1.9] text-[#5C4E42] md:justify-self-end">{section.intro}</p></FadeIn></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{section.cards.map(([title, text], i) => <FadeIn key={title} delay={i * .06} className="h-full"><article className="group flex h-full min-h-[250px] flex-col border border-[#D6C7B7] bg-[#FAF8F5] p-6 transition-colors duration-300 hover:border-[#8C735B] md:p-7"><span className="mb-8 flex h-11 w-11 items-center justify-center border border-[#D6C7B7] text-[#8C735B] transition-colors group-hover:bg-[#8C735B] group-hover:text-[#FAF8F5]"><ExperienceIcon index={i}/></span><h3 className="mb-3 text-lg leading-snug text-[#2E241C]">{title}</h3><p className="flex-1 text-xs leading-[1.85] text-[#6E5D4E]">{text}</p><a href={whatsappLink(scheduleMessage)} target="_blank" rel="noopener noreferrer" className="booking-pop mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#8C735B] opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100">{copy.homeSections.faq.link}<ArrowUpRight size={12}/></a></article></FadeIn>)}</div>
    </div>
  </section>;
}
