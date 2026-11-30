import { useRef, useState, type KeyboardEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";
import { microcopy, translations } from "@/i18n/translations";

const sources = [
  "/images/clinica-recepcao.jpg",
  "/images/clinica-planejamento.jpg",
  "/images/clinica-balcao.jpg",
  "/images/clinica-consultorio.jpg",
  siteConfig.clinicGalleryFifthPhoto,
];

export function ClinicVideo() {
  const galleryCopy = translations.pt.gallery;
  const labels = microcopy.pt;
  const images = sources.map((src, index) => ({
    src,
    alt: galleryCopy.alts[index],
    label: galleryCopy.labels[index],
  }));
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const featuredButtonRef = useRef<HTMLButtonElement>(null);
  const featured = images[featuredIndex];
  const lightboxImage = lightboxIndex === null ? null : images[lightboxIndex];
  const previousIndex = (featuredIndex - 1 + images.length) % images.length;
  const nextIndex = (featuredIndex + 1) % images.length;

  const moveFeatured = (direction: number) => {
    setFeaturedIndex((current) => (current + direction + images.length) % images.length);
  };
  const moveLightbox = (direction: number) => {
    setLightboxIndex((current) => (
      current === null ? null : (current + direction + images.length) % images.length
    ));
  };
  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveFeatured(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveFeatured(1);
    }
  };

  const arrowClassName = "clinic-gallery-arrow flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D6C7B7] bg-[#FAF8F5] text-[#8C735B] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#8C735B] hover:text-[#FAF8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B] lg:h-12 lg:w-12";

  return (
    <section id="clinic" data-nav-theme="light" className="overflow-hidden bg-[#F3ECE4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-10 grid gap-7 lg:grid-cols-[1.1fr_.7fr] lg:items-end">
          <FadeIn>
            <span className="editorial-label">{galleryCopy.eyebrow}</span>
            <h2 className="section-title mt-5 text-[#2E241C]">{galleryCopy.title}</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm leading-[1.9] text-[#5C4E42] lg:justify-self-end">{galleryCopy.intro}</p>
            <p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[.14em] text-[#8C735B] lg:justify-self-end">
              <MapPin size={14} aria-hidden="true" />
              Alphaville Industrial · Barueri
            </p>
          </FadeIn>
        </div>
      </div>

      <div
        role="region"
        aria-label={labels.galleryLabel}
        data-clinic-carousel
        className="clinic-gallery-region mx-auto flex max-w-6xl items-center justify-center gap-4 px-4 lg:gap-6"
        onKeyDown={handleCarouselKeyDown}
      >
        <button
          type="button"
          aria-label={`${galleryCopy.prev}: ${images[previousIndex].label}`}
          data-clinic-preview="previous"
          onClick={() => moveFeatured(-1)}
          className="clinic-gallery-preview clinic-gallery-preview-left hidden h-[360px] w-[15%] shrink-0 overflow-hidden rounded-3xl md:block lg:h-[430px] lg:w-[18%]"
        >
          <img src={images[previousIndex].src} alt="" loading="lazy" />
          <span className="clinic-gallery-preview-label">{images[previousIndex].label}</span>
        </button>

        <button
          type="button"
          aria-label={galleryCopy.prev}
          data-clinic-carousel-navigation="previous"
          onClick={() => moveFeatured(-1)}
          className={`${arrowClassName} hidden md:flex`}
        >
          <ArrowLeft size={19} aria-hidden="true" />
        </button>

        <div className="clinic-gallery-featured-wrap relative min-w-0 flex-1">
          <button
            ref={featuredButtonRef}
            type="button"
            aria-label={`${galleryCopy.enlarge}: ${featured.label}`}
            data-clinic-featured-photo
            onClick={() => setLightboxIndex(featuredIndex)}
            className="clinic-gallery-featured group relative block h-[300px] w-full overflow-hidden rounded-3xl border border-[#E2D9CE] bg-[#E8DDD1] text-left shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B] md:h-[360px] md:max-w-[580px] lg:h-[430px]"
          >
            <img
              src={featured.src}
              alt={featured.alt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <span className="clinic-gallery-caption absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/50 via-transparent to-transparent px-5 pb-5 pt-16 text-[10px] font-medium uppercase tracking-[.17em] text-white">
              {featured.label}
            </span>
          </button>

          <div className="clinic-gallery-mobile-arrows absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 justify-between md:hidden">
            <button
              type="button"
              aria-label={galleryCopy.prev}
              data-clinic-carousel-navigation="previous"
              onClick={() => moveFeatured(-1)}
              className={arrowClassName}
            >
              <ArrowLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={galleryCopy.next}
              data-clinic-carousel-navigation="next"
              onClick={() => moveFeatured(1)}
              className={arrowClassName}
            >
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          aria-label={galleryCopy.next}
          data-clinic-carousel-navigation="next"
          onClick={() => moveFeatured(1)}
          className={`${arrowClassName} hidden md:flex`}
        >
          <ArrowRight size={19} aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label={`${galleryCopy.next}: ${images[nextIndex].label}`}
          data-clinic-preview="next"
          onClick={() => moveFeatured(1)}
          className="clinic-gallery-preview clinic-gallery-preview-right hidden h-[360px] w-[15%] shrink-0 overflow-hidden rounded-3xl md:block lg:h-[430px] lg:w-[18%]"
        >
          <img src={images[nextIndex].src} alt="" loading="lazy" />
          <span className="clinic-gallery-preview-label">{images[nextIndex].label}</span>
        </button>
      </div>

      <Dialog.Root open={lightboxIndex !== null} onOpenChange={(open) => !open && setLightboxIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="clinic-gallery-lightbox fixed inset-0 z-[80] bg-[#2E241C]/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              featuredButtonRef.current?.focus();
            }}
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                moveLightbox(-1);
              } else if (event.key === "ArrowRight") {
                event.preventDefault();
                moveLightbox(1);
              }
            }}
            className="clinic-gallery-lightbox fixed inset-0 z-[81] flex items-center justify-center p-4 outline-none"
          >
            <Dialog.Title className="sr-only">
              {lightboxImage?.alt || galleryCopy.eyebrow}
            </Dialog.Title>
            {lightboxImage && (
              <div className="relative flex h-full max-h-[88vh] w-full max-w-6xl items-center justify-center">
                <img src={lightboxImage.src} alt={lightboxImage.alt} className="max-h-full max-w-full object-contain" />
                <p className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 text-xs tracking-[.16em] text-[#FAF8F5]">
                  {lightboxImage.label}
                </p>
                <Dialog.Close
                  aria-label={galleryCopy.close}
                  className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center border border-white/30 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X size={20} aria-hidden="true" />
                </Dialog.Close>
                <button
                  type="button"
                  aria-label={galleryCopy.prev}
                  onClick={() => moveLightbox(-1)}
                  className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowLeft size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={galleryCopy.next}
                  onClick={() => moveLightbox(1)}
                  className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <p className="sr-only">{labels.locationReference}</p>
    </section>
  );
}
