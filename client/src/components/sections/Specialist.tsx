import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

export function Specialist() {
  if (!siteConfig.showTeamSection) return null;
  return (
    <section id="team" data-nav-theme="light" className="bg-[#faf8f5] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <FadeIn><span className="editorial-label">CORPO CLÍNICO</span><h2 className="section-title mt-5 max-w-2xl text-[#1e1d1b]">Técnica precisa, com <span className="display-serif italic text-[#9e7d44]">escuta próxima.</span></h2></FadeIn>
          <FadeIn delay={0.1}><p className="max-w-sm text-sm leading-[1.9] text-[#5c574f]">Uma equipe preparada para conduzir decisões compartilhadas e acompanhar cada etapa com clareza.</p></FadeIn>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {siteConfig.team.map((person, index) => (
            <FadeIn key={person.image} delay={index * 0.1}>
              <article className="grid overflow-hidden border border-[#e2d9ce] bg-white sm:grid-cols-[.78fr_1fr]">
                <div className="aspect-[4/5] overflow-hidden bg-[#e9e1d7] sm:aspect-auto">
                  <img src={person.image} alt={person.name.startsWith("[") ? `Profissional ${index + 1} da equipe Raoni` : person.name} loading="lazy" className="h-full w-full object-cover object-top" />
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <p className="text-[9px] uppercase tracking-[.2em] text-[#9e7d44]">PROFISSIONAL {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 display-serif text-3xl leading-tight text-[#1e1d1b]">{person.name}</h3>
                  <p className="mt-2 text-[10px] font-medium uppercase tracking-[.12em] text-[#5c574f]">{person.role}</p>
                  <p className="mt-1 text-[10px] text-[#8a6d4b]">{person.cro}</p>
                  <p className="mt-5 text-xs leading-[1.9] text-[#6d665d]">{person.bio}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
