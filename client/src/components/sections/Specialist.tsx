import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";
import { TeamPortrait } from "@/components/TeamPortrait";

export function Specialist() {
  if (!siteConfig.showTeamSection) return null;
  return (
    <section id="team" data-nav-theme="light" className="bg-[#faf8f5] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <FadeIn><span className="editorial-label">CORPO CLÍNICO</span><h2 className="section-title mt-5 max-w-2xl text-[#1e1d1b]">Técnica precisa, com <span className="display-serif italic text-[#9e7d44]">escuta próxima.</span></h2></FadeIn>
          <FadeIn delay={0.1}><p className="max-w-sm text-sm leading-[1.9] text-[#5c574f]">Uma equipe preparada para conduzir decisões compartilhadas e acompanhar cada etapa com clareza.</p></FadeIn>
        </div>
        <div className="grid auto-rows-fr items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.team.map((person, index) => (
            <FadeIn key={person.cro} delay={index * 0.1} className="h-full">
              <article className="flex h-full flex-col overflow-hidden border border-[#e2d9ce] bg-white">
                <div className="shrink-0">
                  <TeamPortrait name={person.name} image={person.image} />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-[9px] uppercase tracking-[.2em] text-[#9e7d44]">PROFISSIONAL {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 display-serif text-2xl leading-tight text-[#1e1d1b]">{person.name}</h3>
                  <p className="mt-auto pt-2 text-[10px] font-medium uppercase tracking-[.12em] text-[#5c574f]">{person.role}</p>
                  <p className="mt-1 text-[10px] text-[#8a6d4b]">{person.cro}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
