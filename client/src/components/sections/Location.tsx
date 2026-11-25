import { Clock3, Instagram, MapPin, Navigation, Phone } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

const encodedAddress = encodeURIComponent(siteConfig.address.mapsQuery);

export function Location() {
  return (
    <section id="location" data-nav-theme="light" className="bg-[#faf8f5] pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <FadeIn><span className="editorial-label">COMO CHEGAR</span><h2 className="mt-4 display-serif text-4xl text-[#1e1d1b] md:text-5xl">No coração de Alphaville.</h2></FadeIn>
          <FadeIn delay={0.1}><p className="max-w-sm text-xs leading-relaxed text-[#6d665d] md:text-right">Em frente ao Shopping Iguatemi Alphaville</p></FadeIn>
        </div>
        <div className="grid border border-[#e2d9ce] bg-white lg:grid-cols-[.78fr_1.22fr]">
          <FadeIn className="flex flex-col justify-between p-7 md:p-10">
            <div>
              <div className="mb-7 flex items-start gap-4"><MapPin className="mt-1 shrink-0 text-[#9e7d44]" size={18} /><address className="not-italic text-sm leading-[1.9] text-[#403c36]">{siteConfig.address.street}<br />{siteConfig.address.neighborhood}<br />{siteConfig.address.cityState} · {siteConfig.address.zipCode}</address></div>
              <div className="space-y-5 border-t border-[#e2d9ce] pt-6">
                <a href={`tel:+${siteConfig.whatsappNumber}`} className="flex items-center gap-3 text-xs text-[#5c574f] hover:text-[#8a6d4b]"><Phone size={15} className="text-[#9e7d44]" />{siteConfig.whatsappDisplay}</a>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xs text-[#5c574f] hover:text-[#8a6d4b]"><Instagram size={15} className="text-[#9e7d44]" />{siteConfig.instagramHandle}</a>
                <div className="flex items-start gap-3 text-xs text-[#5c574f]"><Clock3 size={15} className="mt-0.5 text-[#9e7d44]" /><span>{siteConfig.openingHours}</span></div>
              </div>
            </div>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`} target="_blank" rel="noreferrer" className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 bg-[#18181a] px-5 text-[9px] font-semibold uppercase tracking-[.16em] text-white transition-colors hover:bg-[#9e7d44]"><Navigation size={14} /> Abrir rotas no Google Maps</a>
          </FadeIn>
          <FadeIn direction="left" className="min-h-[340px] border-t border-[#e2d9ce] lg:border-l lg:border-t-0">
            <iframe title="Mapa da Raoni Odontologia Estética em Alphaville" src={`https://www.google.com/maps?q=${encodedAddress}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[340px] w-full border-0" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
