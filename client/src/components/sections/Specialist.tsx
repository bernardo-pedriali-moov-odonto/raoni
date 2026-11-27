import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";
import { TeamPortrait } from "@/components/TeamPortrait";
import { useLocale } from "@/i18n/useLocale";

export function Specialist() {
  const { copy } = useLocale();
  if (!siteConfig.showTeamSection) return null;
  const team = copy.homeSections.team;
  return <section id="team" data-nav-theme="light" className="bg-[#FAF8F5] py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><FadeIn><span className="editorial-label">{team.eyebrow}</span><h2 className="section-title mt-5 max-w-2xl text-[#2E241C]">{team.title}</h2></FadeIn><FadeIn delay={.1}><p className="max-w-sm text-sm leading-[1.9] text-[#5C4E42]">{team.intro}</p></FadeIn></div>
      <div className="grid auto-rows-fr items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">{siteConfig.team.map((person, index) => <FadeIn key={person.cro} delay={index * .08} className="h-full"><article className="flex h-full flex-col overflow-hidden border border-[#D6C7B7] bg-[#F3ECE4]"><div className="shrink-0"><TeamPortrait name={person.name} image={person.image}/></div><div className="flex flex-1 flex-col p-5 md:p-6"><p className="text-[9px] uppercase tracking-[.2em] text-[#8C735B]">{team.titleNumber} {String(index + 1).padStart(2, "0")}</p><h3 className="mt-2 display-serif text-2xl leading-tight text-[#2E241C]">{person.name}</h3><p className="mt-auto pt-3 text-[10px] font-medium uppercase tracking-[.12em] text-[#5C4E42]">{team.role}</p><p className="mt-1 text-[10px] text-[#8C735B]">{person.cro}</p></div></article></FadeIn>)}</div>
    </div>
  </section>;
}
