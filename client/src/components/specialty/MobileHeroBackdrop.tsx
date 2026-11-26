import { SpecialtyMedia } from "@/components/specialty/SpecialtyMedia";

/** The same protected photo background as Clínico Geral, mobile/tablet only. */
export function MobileHeroBackdrop({ src, alt, expected }: { src: string; alt: string; expected: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 lg:hidden" data-mobile-hero-backdrop>
      <SpecialtyMedia src={src} alt={alt} expected={expected} loading="eager" className="absolute inset-0" placeholderClassName="bg-[#F6F2EA] text-[#8C735B]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[#F6F2EA]/[.82]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#F6F2EA] via-transparent to-[#F6F2EA]/40" />
    </div>
  );
}
