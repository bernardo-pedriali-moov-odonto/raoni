import { useState } from "react";
import { Camera } from "lucide-react";

type SpecialtyMediaProps = {
  src: string;
  alt: string;
  expected: string;
  className?: string;
  placeholderClassName?: string;
  loading?: "lazy" | "eager";
  onLoad?: () => void;
  onError?: () => void;
};

const optimizedHeroes: Record<string, string> = {
  "/images/hero-clinica-geral.jpg": "/images/hero-clinica-geral.webp",
  "/images/hero-implantes.png": "/images/hero-implantes.webp",
  "/images/lentes-hero.jpg": "/images/lentes-hero.webp",
};

export function SpecialtyMedia({ src, alt, expected, className = "", placeholderClassName = "", loading = "lazy", onLoad, onError }: SpecialtyMediaProps) {
  const [imageState, setImageState] = useState({ src, status: "loading" });
  const status = imageState.src === src ? imageState.status : "loading";
  const failed = status === "missing";
  return (
    <div className={`specialty-media ${className}`} data-image-state={status}>
      {!failed && <picture className="contents">
        {optimizedHeroes[src] && <source type="image/webp" srcSet={optimizedHeroes[src]} />}
        <img src={src} alt={alt} loading={loading} decoding="async" {...{ fetchpriority: loading === "eager" ? "high" : "auto" }} onLoad={() => {
        setImageState({ src, status: "loaded" });
        onLoad?.();
      }} onError={() => {
        setImageState({ src, status: "missing" });
        onError?.();
      }} />
      </picture>}
      {failed && (
        <div className={`specialty-placeholder ${placeholderClassName}`} role="img" aria-label={`Imagem indisponível: ${expected}`}>
          <Camera size={21} strokeWidth={1.25} aria-hidden="true" />
          <span className="specialty-placeholder-badge">Aguardando: {expected}</span>
        </div>
      )}
    </div>
  );
}

export function BeforeAfter({ item, ethicalNote, tone = "light" }: {
  item: { id: string; title: string; before: string; after: string };
  ethicalNote: string;
  tone?: "light" | "dark";
}) {
  const [position, setPosition] = useState(50);
  const [beforeReady, setBeforeReady] = useState(false);
  const [afterReady, setAfterReady] = useState(false);
  const ready = beforeReady && afterReady;
  const beforeName = item.before.split("/").pop() || item.before;
  const afterName = item.after.split("/").pop() || item.after;
  return (
    <article className={`specialty-case specialty-case-${tone}`}>
      <div className={`specialty-case-frame ${ready ? "is-ready" : "is-pending"}`}>
        <div className="specialty-case-layer">
          <SpecialtyMedia src={item.before} alt="Imagem anterior do caso clínico" expected={beforeName} className="specialty-case-image" onLoad={() => setBeforeReady(true)} onError={() => setBeforeReady(false)} />
          <span className="specialty-case-tag">Antes</span>
        </div>
        <div className="specialty-case-after" style={ready ? { clipPath: `inset(0 0 0 ${position}%)` } : undefined}>
          <SpecialtyMedia src={item.after} alt="Imagem posterior do caso clínico" expected={afterName} className="specialty-case-image" onLoad={() => setAfterReady(true)} onError={() => setAfterReady(false)} />
          <span className="specialty-case-tag">Depois</span>
        </div>
        {ready && <div className="specialty-case-divider" style={{ left: `${position}%` }} aria-hidden="true"><span /></div>}
      </div>
      <div className="specialty-case-controls">
        <div className="flex items-baseline justify-between gap-4"><h3>{item.title}</h3><span className="specialty-case-status">{ready ? "Comparação disponível" : "Imagens não autorizadas / indisponíveis"}</span></div>
        <label className="specialty-case-range">
          <span className="sr-only">Deslize para comparar antes e depois</span>
          <input className="specialty-slider" type="range" min="0" max="100" value={position} disabled={!ready} onChange={(event) => setPosition(Number(event.target.value))} aria-label={`Comparar imagens do caso: ${item.title}`} />
        </label>
        {!ready && <p className="specialty-case-missing">Nenhum caso autorizado foi fornecido. A comparação só será exibida quando as duas imagens válidas forem carregadas.</p>}
      </div>
      <p className="specialty-ethics">{ethicalNote}</p>
    </article>
  );
}
