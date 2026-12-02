import { useState } from "react";

type Props = { inverse?: boolean; className?: string };

export function BrandLogotype({ inverse = false, className = "" }: Props) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const sources = inverse ? ["/brand/logo-raoni-light.png", "/brand/logo-raoni-light.jpg"] : ["/brand/logo-raoni.png"];
  const source = sources[sourceIndex];
  return (
    <span className={`inline-flex items-center ${className}`}>
      {source && <img src={source} alt="Raoni Odontologia Estética" onError={() => setSourceIndex((index) => index + 1)} className="h-auto w-auto max-h-12 max-w-[9.25rem] object-contain" />}
      {!source && <span className="inline-flex flex-col leading-none" aria-label="Raoni Odontologia Estética">
        <span className={`display-serif text-[1.875rem] tracking-[.03em] ${inverse ? "text-[#f5f2ec]" : "text-[#1e1d1b]"}`}>RAONI</span>
        <span className={`mt-1 text-[0.4375rem] font-medium tracking-[.19em] ${inverse ? "text-[#b5afa6]" : "text-[#5c574f]"}`}>ODONTOLOGIA ESTÉTICA</span>
      </span>}
    </span>
  );
}
