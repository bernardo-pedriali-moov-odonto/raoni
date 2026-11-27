import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";
import { PageHeroText } from "@/components/sections/PageHeroText";

const caseVisuals = [
  { tone: "case-visual--plum", ornament: "01", image: "/images/clinica-planejamento.jpg" },
  { tone: "case-visual--ochre", ornament: "02", image: "/images/clinica-consultorio.jpg" },
  { tone: "case-visual--rose", ornament: "03", image: "/images/clinica-balcao.jpg" },
  { tone: "case-visual--sage", ornament: "04", image: "/images/clinica-recepcao.jpg" },
];
export function Hero() {
  const { copy, locale } = useLocale();
  const labels = microcopy[locale];
  const { home } = copy;
  const [active, setActive] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const move = (step: number) => setActive(current => (current + step + home.cases.length) % home.cases.length);
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    pointerStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event: PointerEvent<HTMLElement>) => { if (pointerStart.current === null) return; const delta = event.clientX - pointerStart.current; if (Math.abs(delta) > 42) move(delta < 0 ? 1 : -1); pointerStart.current = null; };
  const current = home.cases[active];
  const visual = caseVisuals[active];
  return <section id="hero" data-nav-theme="light" className="relative overflow-hidden bg-[#FAF8F5] pt-[108px] md:pt-[116px]">
    <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[560px] w-[560px] rounded-full border border-[#E8DDD1] opacity-55"/>
    <div className="relative mx-auto grid min-h-[660px] max-w-[1280px] items-start gap-10 px-5 pb-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-12 lg:pb-16">
      <div className="pt-0">
        <PageHeroText eyebrow={home.eyebrow} title={home.headline} description={home.subheadline} primary={{ href: "#agendar", label: home.appointment }} secondary={{ href: "#treatments", label: home.explore }}>
        <p className="mt-4 text-[10px] leading-relaxed text-[#6E5D4E]">{copy.privateCare}</p>
        <div className="mt-8 border-l-2 border-[#B8965A] bg-[#F3ECE4] px-4 py-3 text-[10px] leading-[1.7] text-[#5C4E42]">
          <span className="block font-semibold uppercase tracking-[.12em] text-[#8C735B]">{labels.internationalLabel}</span>{copy.international}
        </div>
        </PageHeroText>
      </div>
      <FadeIn direction="left" delay={.1} className="relative mx-auto w-full max-w-[570px] lg:mr-0">
        <div role="region" aria-roledescription={labels.carouselRole} aria-label={labels.carouselLabel} tabIndex={0}
          onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { pointerStart.current = null; }}
          onKeyDown={event => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }}
          className="group relative select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B]">
          <article aria-live="polite" className={`relative min-h-[430px] overflow-hidden rounded-[1.35rem] border border-[#D6C7B7] bg-[#F3ECE4] p-5 shadow-[0_25px_70px_rgba(67,52,38,.1)] sm:min-h-[510px] sm:p-7 ${visual.tone}`}>
            <div className="case-visual relative h-[190px] overflow-hidden rounded-[.9rem] sm:h-[245px]">
              <img src={visual.image} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover opacity-[.48] mix-blend-multiply"/>
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(243,236,228,.04),rgba(46,36,28,.32))]"/>
              <span className="display-serif absolute bottom-2 right-5 text-[100px] leading-none text-white/55">{visual.ornament}</span>
              <span className="absolute left-4 top-4 inline-flex rounded-full border border-white/50 bg-[#FAF8F5]/90 px-3 py-2 text-[8px] font-semibold uppercase tracking-[.15em] text-[#5C4E42]">{current.tag}</span>
            </div>
            <div className="pt-5">
              <p className="text-[8px] font-semibold uppercase tracking-[.18em] text-[#8C735B]">{copy.home.illustrative}</p>
              <h2 className="display-serif mt-2 text-[2rem] leading-[1.02] text-[#2E241C] sm:text-[2.4rem]">{current.title}</h2>
              <blockquote className="mt-3 max-w-[440px] text-[12px] leading-[1.8] text-[#5C4E42]">“{current.quote}”</blockquote>
              <p className="mt-4 border-t border-[#D6C7B7] pt-3 text-[9px] uppercase tracking-[.12em] text-[#6E5D4E]">{current.attribution} · {copy.home.illustrative}</p>
            </div>
          </article>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-[9px] uppercase tracking-[.14em] text-[#6E5D4E]">{copy.home.drag}</p>
            <div className="flex items-center gap-2">
              <div className="mr-2 flex gap-1.5" role="group" aria-label={labels.storyChoices}>
                {home.cases.map((item, index) => <button key={item.tag} type="button" aria-label={`${index + 1} / ${home.cases.length}: ${item.tag}`} aria-pressed={active === index} onClick={() => setActive(index)} className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] ${active === index ? "w-7 bg-[#8C735B]" : "w-2 bg-[#C9BBAA]"}`}/>)}
              </div>
              <button type="button" aria-label={labels.previousStory} onClick={() => move(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6C7B7] bg-[#FAF8F5] text-[#5C4E42] hover:bg-[#F3ECE4]"><ChevronLeft size={17}/></button>
              <button type="button" aria-label={labels.nextStory} onClick={() => move(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6C7B7] bg-[#FAF8F5] text-[#5C4E42] hover:bg-[#F3ECE4]"><ChevronRight size={17}/></button>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>;
}
