import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { useLocale } from "@/i18n/useLocale";
import { microcopy, translations } from "@/i18n/translations";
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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pointerStart = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const featuredButtonRef = useRef<HTMLButtonElement>(null);
  const move = (step: number) => setActive(current => (current + step + home.cases.length) % home.cases.length);
  const moveLightbox = (step: number) => setLightboxIndex(current => current === null ? null : (current + step + home.cases.length) % home.cases.length);
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    const interactive = target.closest<HTMLElement>("button, a");
    if (interactive && !target.closest(".hero-story-photo")) return;
    pointerStart.current = event.clientX;
    (interactive || event.currentTarget).setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    if (Math.abs(delta) > 42) {
      draggedRef.current = true;
      move(delta < 0 ? 1 : -1);
      window.setTimeout(() => { draggedRef.current = false; }, 450);
    }
    pointerStart.current = null;
  };
  const current = home.cases[active];
  const visual = caseVisuals[active];
  const previousIndex = (active - 1 + home.cases.length) % home.cases.length;
  const nextIndex = (active + 1) % home.cases.length;
  const previousVisual = caseVisuals[previousIndex];
  const nextVisual = caseVisuals[nextIndex];
  const lightboxCase = lightboxIndex === null ? null : home.cases[lightboxIndex];
  const lightboxVisual = lightboxIndex === null ? null : caseVisuals[lightboxIndex];
  const galleryCopy = translations[locale].gallery;
  const arrowClassName = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6C7B7] bg-[#FAF8F5] text-[#8C735B] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#8C735B] hover:text-[#FAF8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] lg:h-11 lg:w-11";
  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  };
  return <section id="hero" data-nav-theme="light" className="relative overflow-hidden bg-[#FAF8F5] pt-[96px] md:pt-[100px]">
    <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[560px] w-[560px] rounded-full border border-[#E8DDD1] opacity-55"/>
    <div className="relative mx-auto grid max-w-[1280px] items-start gap-10 px-5 pb-6 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-12 lg:pb-8">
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
          onKeyDown={handleCarouselKeyDown}
          className="group relative select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B]">
          <div className="flex w-full items-center justify-center gap-1.5 sm:gap-2.5 lg:gap-3">
            <button type="button" aria-label={`${labels.previousStory}: ${home.cases[previousIndex].tag}`} onClick={() => move(-1)}
              className={`hero-story-preview hero-story-preview--previous hidden h-[230px] w-[14%] shrink-0 overflow-hidden rounded-3xl sm:block sm:h-[280px] sm:w-[14%] lg:h-[320px] lg:w-[15%] ${previousVisual.tone}`}>
              <img src={previousVisual.image} alt="" draggable={false} className="h-full w-full object-cover opacity-70 mix-blend-multiply"/>
            </button>
            <button type="button" aria-label={labels.previousStory} onClick={() => move(-1)} className={arrowClassName}>
              <ChevronLeft size={17} aria-hidden="true"/>
            </button>
            <div className="min-w-0 flex-1">
              <button ref={featuredButtonRef} type="button" aria-label={`${galleryCopy.enlarge}: ${current.tag}`} onClick={() => setLightboxIndex(active)}
                onClickCapture={event => {
                  if (draggedRef.current) {
                    event.preventDefault();
                    event.stopPropagation();
                    draggedRef.current = false;
                  }
                }}
                className={`hero-story-photo case-visual relative block h-[230px] w-full overflow-hidden rounded-3xl border border-[#D6C7B7] text-left shadow-[0_18px_45px_rgba(67,52,38,.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B] sm:h-[280px] lg:h-[320px] ${visual.tone}`}>
                <img src={visual.image} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover opacity-[.58] mix-blend-multiply"/>
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(135deg,rgba(243,236,228,.04),rgba(46,36,28,.34))]"/>
                <span aria-hidden="true" className="display-serif absolute bottom-1 right-5 text-[100px] leading-none text-white/55 sm:text-[120px]">{visual.ornament}</span>
                <span className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-[#2E241C]/60 via-[#2E241C]/10 to-transparent px-4 pb-4 pt-12 text-left text-[8px] font-semibold uppercase tracking-[.15em] text-white sm:px-5 sm:pb-5">{current.tag}</span>
              </button>
            </div>
            <button type="button" aria-label={labels.nextStory} onClick={() => move(1)} className={arrowClassName}>
              <ChevronRight size={17} aria-hidden="true"/>
            </button>
            <button type="button" aria-label={`${labels.nextStory}: ${home.cases[nextIndex].tag}`} onClick={() => move(1)}
              className={`hero-story-preview hero-story-preview--next hidden h-[230px] w-[14%] shrink-0 overflow-hidden rounded-3xl sm:block sm:h-[280px] sm:w-[14%] lg:h-[320px] lg:w-[15%] ${nextVisual.tone}`}>
              <img src={nextVisual.image} alt="" draggable={false} className="h-full w-full object-cover opacity-70 mix-blend-multiply"/>
            </button>
          </div>
          <article aria-live="polite" className="mt-4 px-1 sm:mt-5">
            <p className="text-[8px] font-semibold uppercase tracking-[.18em] text-[#8C735B]">{copy.home.illustrative}</p>
            <h2 className="display-serif mt-2 text-[2rem] leading-[1.02] text-[#2E241C] sm:text-[2.4rem]">{current.title}</h2>
            <blockquote className="mt-3 max-w-[440px] text-[12px] leading-[1.8] text-[#5C4E42]">“{current.quote}”</blockquote>
            <p className="mt-4 border-t border-[#D6C7B7] pt-3 text-[9px] uppercase tracking-[.12em] text-[#6E5D4E]">{current.attribution} · {copy.home.illustrative}</p>
          </article>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-[9px] uppercase tracking-[.14em] text-[#6E5D4E]">{copy.home.drag}</p>
            <div className="flex items-center gap-2">
              <div className="mr-2 flex gap-1.5" role="group" aria-label={labels.storyChoices}>
                {home.cases.map((item, index) => <button key={item.tag} type="button" aria-label={`${index + 1} / ${home.cases.length}: ${item.tag}`} aria-pressed={active === index} onClick={() => setActive(index)} className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] ${active === index ? "w-7 bg-[#8C735B]" : "w-2 bg-[#C9BBAA]"}`}/>)}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
    <Dialog.Root open={lightboxIndex !== null} onOpenChange={open => !open && setLightboxIndex(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#2E241C]/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out"/>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={event => { event.preventDefault(); featuredButtonRef.current?.focus(); }}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key === "ArrowLeft") { event.preventDefault(); moveLightbox(-1); }
            if (event.key === "ArrowRight") { event.preventDefault(); moveLightbox(1); }
          }}
          className="fixed inset-0 z-[81] flex items-center justify-center p-4 outline-none"
        >
          <Dialog.Title className="sr-only">{lightboxCase?.title || galleryCopy.eyebrow}</Dialog.Title>
          {lightboxCase && lightboxVisual && (
            <div className="relative flex h-full max-h-[88vh] w-full max-w-5xl items-center justify-center">
              <img src={lightboxVisual.image} alt={`${lightboxCase.tag}: ${lightboxCase.title}`} className="max-h-full max-w-full rounded-2xl object-contain"/>
              <p className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 whitespace-nowrap text-xs tracking-[.16em] text-[#FAF8F5]">{lightboxCase.tag}</p>
              <Dialog.Close aria-label={galleryCopy.close} className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <X size={20} aria-hidden="true"/>
              </Dialog.Close>
              <button type="button" aria-label={galleryCopy.prev} onClick={() => moveLightbox(-1)} className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <ArrowLeft size={19} aria-hidden="true"/>
              </button>
              <button type="button" aria-label={galleryCopy.next} onClick={() => moveLightbox(1)} className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <ArrowRight size={19} aria-hidden="true"/>
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </section>;
}
