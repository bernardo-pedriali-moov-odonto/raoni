import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

export function ClinicVideo() {
  const images = [
    { src: "/images/clinica-recepcao.jpg", alt: "Recepção acolhedora da clínica em Alphaville", label: "Recepção" },
    { src: "/images/clinica-planejamento.jpg", alt: "Sala dedicada ao planejamento e diagnóstico", label: "Planejamento" },
    { src: "/images/clinica-balcao.jpg", alt: "Balcão de atendimento personalizado", label: "Atendimento" },
    { src: "/images/clinica-consultorio.jpg", alt: "Consultório com tecnologia digital", label: "Consultório" },
    { src: siteConfig.clinicGalleryFifthPhoto, alt: "Atendimento clínico na Raoni Odontologia Estética", label: "Cuidado próximo" },
  ];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : images[activeIndex];
  const changeImage = (direction: number) => {
    setActiveIndex((current) => current === null ? 0 : (current + direction + images.length) % images.length);
  };

  return (
    <section id="clinic" data-nav-theme="light" className="bg-[#f2ede6] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 grid gap-7 lg:grid-cols-[1.1fr_.7fr] lg:items-end">
          <FadeIn><span className="editorial-label">A CLÍNICA · ALPHAVILLE</span><h2 className="section-title mt-5 text-[#1e1d1b]">Um ambiente pensado para <span className="display-serif italic text-[#9e7d44]">tranquilidade e precisão.</span></h2></FadeIn>
          <FadeIn delay={0.1}><p className="max-w-md text-sm leading-[1.9] text-[#5c574f] lg:justify-self-end">Um espaço reservado em frente ao Shopping Iguatemi Alphaville, com scanner digital, raio-x digital e uma sala dedicada ao planejamento individualizado.</p><p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[.14em] text-[#8a6d4b] lg:justify-self-end"><MapPin size={14} /> Alphaville Industrial · Barueri</p></FadeIn>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:h-[500px] lg:grid-cols-3 lg:grid-rows-2 xl:h-[540px]">
          {images.map((image, index) => (
            <FadeIn key={`${image.src}-${index}`} delay={index * 0.06} className={`h-full min-h-0 ${index === 0 ? "lg:row-span-2" : ""} ${index === 1 ? "lg:col-start-2 lg:row-start-1" : ""} ${index === 2 ? "lg:col-start-3 lg:row-start-1" : ""} ${index === 3 ? "lg:col-start-2 lg:row-start-2" : ""} ${index === 4 ? "lg:col-start-3 lg:row-start-2" : ""}`}>
              <button type="button" onClick={() => setActiveIndex(index)} aria-label={`Ampliar foto: ${image.label}`} className={`group relative block h-full min-h-[240px] w-full overflow-hidden rounded-2xl bg-[#e5ddd2] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] ${index === 0 ? "min-h-[320px] lg:min-h-0" : "aspect-square lg:aspect-auto lg:min-h-0"}`}>
                <img src={image.src} alt={image.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pb-4 pt-12 text-[9px] font-medium uppercase tracking-[.18em] text-white md:px-6 md:pb-6">{image.label}</span>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
      <Dialog.Root open={activeIndex !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-[#18181a]/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
          <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[81] flex items-center justify-center p-4 outline-none">
            <Dialog.Title className="sr-only">{active?.alt || "Galeria da clínica"}</Dialog.Title>
            {active && <div className="relative flex h-full max-h-[88vh] w-full max-w-6xl items-center justify-center">
              <img src={active.src} alt={active.alt} className="max-h-full max-w-full object-contain" />
              <p className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 text-xs tracking-[.16em] text-[#f5f2ec]">{active.label}</p>
              <Dialog.Close aria-label="Fechar galeria" className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center border border-white/30 text-white hover:bg-white/10"><X size={20} /></Dialog.Close>
              <button type="button" aria-label="Foto anterior" onClick={() => changeImage(-1)} className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10"><ArrowLeft size={19} /></button>
              <button type="button" aria-label="Próxima foto" onClick={() => changeImage(1)} className="absolute right-0 top-1/2 flex h-11 w-11 translate-y-[-50%] items-center justify-center border border-white/30 text-white hover:bg-white/10"><ArrowRight size={19} /></button>
            </div>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <p className="sr-only">{siteConfig.address.reference}</p>
    </section>
  );
}
