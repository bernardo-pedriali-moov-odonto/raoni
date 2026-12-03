import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Camera, ChevronsLeftRight, X } from "lucide-react";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";

export type BeforeAfterCase = {
  id: string;
  title: string;
  before: string;
  after: string;
  beforeObjectPosition?: string;
  afterObjectPosition?: string;
  beforeTransform?: string;
  afterTransform?: string;
};

type BeforeAfterSliderProps = {
  item: BeforeAfterCase;
  caption?: string;
  beforeObjectPosition?: string;
  afterObjectPosition?: string;
  beforeTransform?: string;
  afterTransform?: string;
};

type ComparisonStageProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeObjectPosition: string;
  afterObjectPosition: string;
  beforeTransform?: string;
  afterTransform?: string;
  title: string;
  position: number;
  onPositionChange: (next: number) => void;
  beforeReady: boolean;
  afterReady: boolean;
  beforeFailed: boolean;
  afterFailed: boolean;
  onBeforeLoad: () => void;
  onBeforeError: () => void;
  onAfterLoad: () => void;
  onAfterError: () => void;
  beforeFilename: string;
  afterFilename: string;
  beforeLabel: string;
  afterLabel: string;
  compareLabel: string;
  zoomLabel: string;
  onZoom?: () => void;
  isModal?: boolean;
};

function ComparisonStage({
  beforeSrc,
  afterSrc,
  beforeObjectPosition,
  afterObjectPosition,
  beforeTransform,
  afterTransform,
  title,
  position,
  onPositionChange,
  beforeReady,
  afterReady,
  beforeFailed,
  afterFailed,
  onBeforeLoad,
  onBeforeError,
  onAfterLoad,
  onAfterError,
  beforeFilename,
  afterFilename,
  beforeLabel,
  afterLabel,
  compareLabel,
  zoomLabel,
  onZoom,
  isModal = false,
}: ComparisonStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width <= 0) return;
    const pct = ((clientX - bounds.left) / bounds.width) * 100;
    onPositionChange(Math.min(100, Math.max(0, pct)));
  };

  return (
    <div
      ref={stageRef}
      role="slider"
      tabIndex={0}
      aria-label={`${compareLabel}: ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden bg-[#EFE7DC] touch-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C735B]"
      onPointerDown={(event) => {
        if (event.button !== 0 && event.pointerType === "mouse") return;
        draggingRef.current = true;
        if (typeof event.currentTarget.setPointerCapture === "function") {
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // Ignore capture errors in synthetic test environments.
          }
        }
        updateFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!draggingRef.current) return;
        updateFromClientX(event.clientX);
      }}
      onPointerUp={(event) => {
        draggingRef.current = false;
        if (
          typeof event.currentTarget.hasPointerCapture === "function" &&
          event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onPointerCancel={(event) => {
        draggingRef.current = false;
        if (
          typeof event.currentTarget.hasPointerCapture === "function" &&
          event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onKeyDown={(event) => {
        const step = event.shiftKey ? 5 : 2;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          onPositionChange(Math.max(0, position - step));
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          onPositionChange(Math.min(100, position + step));
        } else if (event.key === "Home") {
          event.preventDefault();
          onPositionChange(0);
        } else if (event.key === "End") {
          event.preventDefault();
          onPositionChange(100);
        }
      }}
    >
      {/* Bottom Layer: DEPOIS (visible on the right, from position% to 100%) */}
      <div className="pointer-events-none absolute inset-0">
        {!afterReady && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#F3ECE4] px-6 text-center"
            style={{
              backgroundImage:
                "radial-gradient(circle at 72% 32%, rgba(184, 150, 90, 0.16) 0%, rgba(243, 236, 228, 0) 62%)",
            }}
          >
            <div className="ml-auto mr-3 flex max-w-[175px] flex-col items-center gap-2 border border-[#D6C7B7]/80 bg-[#FAF8F5]/80 px-3.5 py-4 text-[#8C735B] sm:mr-6">
              <Camera size={18} strokeWidth={1.35} aria-hidden="true" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#2E241C]">
                {afterLabel}
              </span>
              <span className="break-all text-[9px] leading-snug tracking-[0.04em] text-[#6E5D4E]">
                {afterFilename}
              </span>
            </div>
          </div>
        )}
        {afterSrc && !afterFailed && (
          <img
            src={afterSrc}
            alt={`${title} — ${afterLabel}`}
            draggable={false}
            onLoad={onAfterLoad}
            onError={onAfterError}
            style={{
              objectPosition: afterObjectPosition,
              transform: afterTransform,
            }}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
              afterReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      {/* Top Layer: ANTES (visible on the left, from 0% to position%, controlled strictly by clip-path) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {!beforeReady && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#E4D8C9] px-6 text-center"
            style={{
              backgroundImage:
                "radial-gradient(circle at 28% 36%, rgba(140, 115, 91, 0.16) 0%, rgba(228, 216, 201, 0) 62%)",
            }}
          >
            <div className="ml-3 mr-auto flex max-w-[175px] flex-col items-center gap-2 border border-[#C8B7A2] bg-[#F3ECE4]/80 px-3.5 py-4 text-[#8C735B] sm:ml-6">
              <Camera size={18} strokeWidth={1.35} aria-hidden="true" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#2E241C]">
                {beforeLabel}
              </span>
              <span className="break-all text-[9px] leading-snug tracking-[0.04em] text-[#6E5D4E]">
                {beforeFilename}
              </span>
            </div>
          </div>
        )}
        {beforeSrc && !beforeFailed && (
          <img
            src={beforeSrc}
            alt={`${title} — ${beforeLabel}`}
            draggable={false}
            onLoad={onBeforeLoad}
            onError={onBeforeError}
            style={{
              objectPosition: beforeObjectPosition,
              transform: beforeTransform,
            }}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
              beforeReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      {/* Top-Left Badge: ANTES */}
      <span className="pointer-events-none absolute left-3 top-3 z-20 bg-[#262320]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF8F5]">
        {beforeLabel}
      </span>

      {/* Top-Right Badge: DEPOIS */}
      <span className="pointer-events-none absolute right-3 top-3 z-20 bg-[#262320]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF8F5]">
        {afterLabel}
      </span>

      {/* Vertical Gold/Champagne Divider & Circular Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-[1.5px] -translate-x-1/2 bg-[#D4B87A]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F2EC]/80 bg-[#262320] text-[#FAF8F5] shadow-md">
          <ChevronsLeftRight size={16} strokeWidth={1.6} />
        </span>
      </div>

      {/* Bottom-Right Zoom Button: AMPLIAR */}
      {!isModal && onZoom && (
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onZoom();
          }}
          className="absolute bottom-3 right-3 z-20 bg-[#262320]/90 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF8F5] transition-colors hover:bg-[#8C735B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B87A]"
        >
          {zoomLabel}
        </button>
      )}
    </div>
  );
}

export function BeforeAfterSlider({
  item,
  caption,
  beforeObjectPosition,
  afterObjectPosition,
  beforeTransform,
  afterTransform,
}: BeforeAfterSliderProps) {
  const { locale } = useLocale();
  const labels = microcopy[locale];
  const resolvedBeforeObjectPosition = beforeObjectPosition ?? item.beforeObjectPosition ?? "center";
  const resolvedAfterObjectPosition = afterObjectPosition ?? item.afterObjectPosition ?? "center";
  const resolvedBeforeTransform = beforeTransform ?? item.beforeTransform;
  const resolvedAfterTransform = afterTransform ?? item.afterTransform;
  const [position, setPosition] = useState(50);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded] = useState(false);
  const [beforeFailed, setBeforeFailed] = useState(!item.before);
  const [afterFailed, setAfterFailed] = useState(!item.after);

  const beforeFilename = item.before.split("/").pop() ?? item.before;
  const afterFilename = item.after.split("/").pop() ?? item.after;
  const beforeReady = beforeLoaded && !beforeFailed;
  const afterReady = afterLoaded && !afterFailed;

  useEffect(() => {
    setBeforeLoaded(false);
    setBeforeFailed(!item.before);
  }, [item.before]);

  useEffect(() => {
    setAfterLoaded(false);
    setAfterFailed(!item.after);
  }, [item.after]);

  useEffect(() => {
    if (!zoomOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen]);

  const modalContent = zoomOpen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${labels.compare}: ${item.title}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1E1915]/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={() => setZoomOpen(false)}
    >
      <div
        className="relative w-full max-w-[min(92vw,720px)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4 text-[#FAF8F5]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF8F5]/90">
            {item.title}
          </p>
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label={labels.closeZoom}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#FAF8F5]/30 bg-[#262320]/90 text-[#FAF8F5] transition-colors hover:border-[#D4B87A] hover:bg-[#8C735B]"
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>
        <div className="rounded-[2px] border border-[#D6C7B7]/80 bg-[#FAF8F5] p-2.5 shadow-2xl">
          <ComparisonStage
            beforeSrc={item.before}
            afterSrc={item.after}
            beforeObjectPosition={resolvedBeforeObjectPosition}
            afterObjectPosition={resolvedAfterObjectPosition}
            beforeTransform={resolvedBeforeTransform}
            afterTransform={resolvedAfterTransform}
            title={item.title}
            position={position}
            onPositionChange={setPosition}
            beforeReady={beforeReady}
            afterReady={afterReady}
            beforeFailed={beforeFailed}
            afterFailed={afterFailed}
            onBeforeLoad={() => setBeforeLoaded(true)}
            onBeforeError={() => setBeforeFailed(true)}
            onAfterLoad={() => setAfterLoaded(true)}
            onAfterError={() => setAfterFailed(true)}
            beforeFilename={beforeFilename}
            afterFilename={afterFilename}
            beforeLabel={labels.before}
            afterLabel={labels.after}
            compareLabel={labels.compare}
            zoomLabel={labels.zoom}
            isModal
          />
        </div>
        <p className="mt-3 text-center text-[10px] uppercase tracking-[0.18em] text-[#E8DDD1]">
          {caption ?? labels.dragToCompare}
        </p>
      </div>
    </div>
  ) : null;

  return (
    <article className="text-[#2E241C]">
      <div className="rounded-[2px] border border-[#D6C7B7] bg-[#FAF8F5] p-2.5">
        <ComparisonStage
          beforeSrc={item.before}
          afterSrc={item.after}
          beforeObjectPosition={resolvedBeforeObjectPosition}
          afterObjectPosition={resolvedAfterObjectPosition}
          beforeTransform={resolvedBeforeTransform}
          afterTransform={resolvedAfterTransform}
          title={item.title}
          position={position}
          onPositionChange={setPosition}
          beforeReady={beforeReady}
          afterReady={afterReady}
          beforeFailed={beforeFailed}
          afterFailed={afterFailed}
          onBeforeLoad={() => setBeforeLoaded(true)}
          onBeforeError={() => setBeforeFailed(true)}
          onAfterLoad={() => setAfterLoaded(true)}
          onAfterError={() => setAfterFailed(true)}
          beforeFilename={beforeFilename}
          afterFilename={afterFilename}
          beforeLabel={labels.before}
          afterLabel={labels.after}
          compareLabel={labels.compare}
          zoomLabel={labels.zoom}
          onZoom={() => setZoomOpen(true)}
        />
      </div>
      {item.title && (
        <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2E241C]">
          {item.title}
        </p>
      )}
      <p
        className={`${
          item.title ? "mt-1" : "mt-3"
        } text-center text-[10px] uppercase tracking-[0.18em] text-[#7A6F64]`}
      >
        {caption ?? labels.dragToCompare}
      </p>
      {modalContent && typeof document !== "undefined"
        ? createPortal(modalContent, document.body)
        : modalContent}
    </article>
  );
}

export default BeforeAfterSlider;
