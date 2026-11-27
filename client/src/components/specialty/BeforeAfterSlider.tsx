import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";

export type BeforeAfterCase = {
  id: string;
  title: string;
  before: string;
  after: string;
};

type BeforeAfterSliderProps = {
  item: BeforeAfterCase;
};

export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const { locale } = useLocale();
  const labels = microcopy[locale];
  const before = labels.before;
  const after = labels.after;
  const [position, setPosition] = useState(50);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded] = useState(false);
  const [beforeFailed, setBeforeFailed] = useState(!item.before);
  const [afterFailed, setAfterFailed] = useState(!item.after);
  const frameRef = useRef<HTMLDivElement>(null);
  const pairReady = beforeLoaded && afterLoaded && !beforeFailed && !afterFailed;
  const beforeFilename = item.before.split("/").pop() ?? item.before;
  const afterFilename = item.after.split("/").pop() ?? item.after;

  const updatePosition = (clientX: number) => {
    const bounds = frameRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width <= 0) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)));
  };

  return (
    <article className="specialty-case text-[#2E241C]">
      <div
        ref={frameRef}
        className={`specialty-case-frame rounded-xl border border-[#D6C7B7] ${pairReady ? "" : "is-pending"}`}
        onPointerDown={(event) => {
          if (pairReady && (event.pointerType === "mouse" || event.pointerType === "touch")) {
            event.currentTarget.setPointerCapture(event.pointerId);
            updatePosition(event.clientX);
          }
        }}
        onPointerMove={(event) => {
          if (pairReady && event.currentTarget.hasPointerCapture(event.pointerId)) updatePosition(event.clientX);
        }}
        onPointerUp={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
      >
        {item.before && <img className="sr-only" src={item.before} alt="" onLoad={() => setBeforeLoaded(true)} onError={() => setBeforeFailed(true)} />}
        {item.after && <img className="sr-only" src={item.after} alt="" onLoad={() => setAfterLoaded(true)} onError={() => setAfterFailed(true)} />}
        {pairReady ? <>
          <div className="specialty-case-layer specialty-case-image">
             <img src={item.before} alt={`${item.title} — ${before}`} draggable={false} />
          </div>
          <div className="specialty-case-after specialty-case-image" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
             <img src={item.after} alt={`${item.title} — ${after}`} draggable={false} />
          </div>
          <span className="specialty-case-tag">{before.toUpperCase()}</span>
          <span className="specialty-case-tag specialty-case-tag-after">{after.toUpperCase()}</span>
          <div className="specialty-case-divider" style={{ left: `${position}%` }} aria-hidden="true">
            <span><ChevronsLeftRight size={19} strokeWidth={1.7} /></span>
          </div>
        </> : <>
          <div className="specialty-case-pending-side" role="img" aria-label={labels.beforeAlt.replace("{file}", beforeFilename)}>
            <span className="specialty-label">{before.toUpperCase()}</span><span className="specialty-placeholder-badge">{beforeFilename}</span>
          </div>
          <div className="specialty-case-pending-side" role="img" aria-label={labels.afterAlt.replace("{file}", afterFilename)}>
            <span className="specialty-label">{after.toUpperCase()}</span><span className="specialty-placeholder-badge">{afterFilename}</span>
          </div>
        </>}
      </div>
      <div className="specialty-case-controls">
        <h3>{item.title}</h3>
        <label className="specialty-case-range">
          <span className="sr-only">{labels.sliderHint}: {item.title}</span>
          <input
            className="specialty-slider w-full cursor-ew-resize accent-[#C9A86A]"
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.currentTarget.value))}
            disabled={!pairReady}
            aria-label={`${labels.compare}: ${item.title}`}
          />
        </label>
      </div>
    </article>
  );
}

export default BeforeAfterSlider;
