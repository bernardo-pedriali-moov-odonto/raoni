import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";

const sources = ["/images/clinica-recepcao.jpg", "/images/clinica-planejamento.jpg", "/images/clinica-balcao.jpg", "/images/clinica-consultorio.jpg", siteConfig.clinicGalleryFifthPhoto];
export function ClinicVideo({ variant }: { variant?: "home" } = {}) {
  const { copy, locale } = useLocale();
  const labels = microcopy[locale];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const images = sources.map((src, index) => ({ src, alt: copy.gallery.alts[index], label: copy.gallery.labels[index] }));
  const active = activeIndex === null ? null : images[activeIndex];
  const changeImage = (direction: number) => setActiveIndex(current => current === null ? 0 : (current + direction + images.length) % images.length);
  useEffect(() => {
    if (activeIndex === null) return;
    const key = (event: KeyboardEvent) => { if (event.key === "ArrowLeft") changeImage(-1); if (event.key === "ArrowRight") changeImage(1); };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  }, [activeIndex]);
  return <section id="clinic" data-nav-theme="light" className={`overflow-hidden ${variant === "home" ? "bg-[#EEE3D8]" : "bg-[#F3ECE4]"} py-20 md:py-28`}>
    <div className="site-container">
      <div className="mb-10 grid gap-7 lg:grid-cols-[1.1fr_.7fr] lg:items-end">
        <FadeIn><span className="editorial-label">{copy.gallery.eyebrow}</span><h2 className="section-title mt-5 text-[#2E241C]">{copy.gallery.title}</h2></FadeIn>
        <FadeIn delay={.1}><p className="max-w-md text-sm leading-[1.9] text-[#5C4E42] lg:justify-self-end">{copy.gallery.intro}</p><p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[.14em] text-[#8C735B] lg:justify-self-end"><MapPin size={14}/>Alphaville Industrial · Barueri</p></FadeIn>
      </div>
    </div>
    <div role="region" className="clinic-gallery-track overflow-hidden focus-within:outline-none" aria-label={labels.galleryLabel}>
      <div className="clinic-gallery-marquee flex w-max">
        <div className="flex gap-4 pr-4">{images.map((image, index) => <button key={image.src} type="button" onClick={() => setActiveIndex(index)} aria-label={`${copy.gallery.enlarge}: ${image.label}`} className="group relative h-[16.25rem] w-[min(78vw,22.5rem)] shrink-0 overflow-hidden rounded-2xl bg-[#E8DDD1] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] md:h-[20rem] md:w-[26.25rem]">
          <img src={image.src} alt={image.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"/>
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E241C]/75 via-[#2E241C]/20 to-transparent px-5 pb-5 pt-14 text-[0.6rem] font-medium uppercase tracking-[.17em] text-white">{image.label}</span>
        </button>)}</div>
        <div className="clinic-gallery-duplicate flex gap-4 pr-4" aria-hidden="true">{images.map((image, index) => <div key={`duplicate-${image.src}`} role="button" tabIndex={-1} onClick={() => setActiveIndex(index)} className="relative h-[16.25rem] w-[min(78vw,22.5rem)] shrink-0 cursor-zoom-in overflow-hidden rounded-2xl bg-[#E8DDD1] md:h-[20rem] md:w-[26.25rem]"><img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover"/><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E241C]/75 to-transparent px-5 pb-5 pt-14 text-[0.6rem] uppercase tracking-[.17em] text-white">{image.label}</span></div>)}</div>
      </div>
    </div>
    <Dialog.Root open={activeIndex !== null} onOpenChange={open => !open && setActiveIndex(null)}>
      <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-[80] bg-[#2E241C]/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out"/>
        <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[81] flex items-center justify-center p-4 outline-none">
          <Dialog.Title className="sr-only">{active?.alt || copy.gallery.eyebrow}</Dialog.Title>
          {active && <div className="relative flex h-full max-h-[88vh] w-full max-w-6xl items-center justify-center"><img src={active.src} alt={active.alt} className="max-h-full max-w-full object-contain"/><p className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 text-xs tracking-[.16em] text-[#FAF8F5]">{active.label}</p>
            <Dialog.Close aria-label={copy.gallery.close} className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center border border-white/30 text-white hover:bg-white/10"><X size={20}/></Dialog.Close>
            <button type="button" aria-label={copy.gallery.prev} onClick={() => changeImage(-1)} className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10"><ArrowLeft size={19}/></button>
            <button type="button" aria-label={copy.gallery.next} onClick={() => changeImage(1)} className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10"><ArrowRight size={19}/></button>
          </div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
    <p className="sr-only">{labels.locationReference}</p>
  </section>;
}
