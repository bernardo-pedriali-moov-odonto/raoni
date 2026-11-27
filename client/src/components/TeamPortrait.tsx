import { useState } from "react";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";

type TeamPortraitProps = {
  name: string;
  image: string;
  initials?: string;
};

export function TeamPortrait({ name, image, initials: providedInitials }: TeamPortraitProps) {
  const { locale } = useLocale();
  const labels = microcopy[locale];
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const names = name.replace(/^Dr(?:a)?\.\s*/i, "").trim().split(/\s+/);
  const initials = providedInitials || `${names[0]?.[0] ?? ""}${names.length > 1 ? names[names.length - 1][0] : ""}`;

  return (
    <div className="aspect-[4/5] w-full overflow-hidden bg-[#e9e1d7]">
      {failedImage !== image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setFailedImage(image)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div
          role="img"
          aria-label={labels.portraitAlt.replace("{name}", name)}
          className="flex h-full w-full flex-col items-center justify-center gap-6 bg-gradient-to-br from-[#f2ede6] to-[#e2d9ce] px-6 text-center"
        >
          <span aria-hidden="true" className="display-serif flex h-28 w-28 items-center justify-center rounded-full border border-[#b8965a]/50 text-5xl font-light text-[#8a6d4b]">
            {initials}
          </span>
          <span className="text-[9px] uppercase tracking-[.22em] text-[#5c574f]">{labels.portraitFallback}</span>
        </div>
      )}
    </div>
  );
}
