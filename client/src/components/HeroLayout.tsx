import type { ReactNode } from "react";

type HeroLayoutProps = {
  id?: string;
  bgClassName?: string;
  backgroundSlot?: ReactNode;
  left: ReactNode;
  right?: ReactNode;
  pillars: readonly string[];
  footerClassName?: string;
};

export function HeroLayout({
  id,
  bgClassName = "bg-[#F3ECE4]",
  backgroundSlot,
  left,
  right,
  pillars,
  footerClassName = "",
}: HeroLayoutProps) {
  return (
    <section
      id={id}
      data-nav-theme="light"
      className={`relative flex flex-col justify-between overflow-hidden pt-[var(--header-height)] lg:min-h-[min(100svh,56rem)] ${bgClassName}`}
    >
      {backgroundSlot}

      <div className="relative z-10 flex flex-1 items-center">
        <div className="site-container py-8 sm:py-10 lg:py-[clamp(1.25rem,3svh,3rem)]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start text-left lg:col-span-6">
              {left}
            </div>
            {right !== undefined && (
              <div className="flex items-center justify-end lg:col-span-6">
                {right}
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        className={`relative z-10 mt-auto border-t border-[#D6C7B7]/60 ${footerClassName}`}
      >
        <div className="site-container grid grid-cols-1 divide-y divide-[#D6C7B7]/50 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {pillars.map((pillar, index) => (
            <div
              key={pillar}
              className="flex items-center gap-3 py-3.5 sm:px-3 lg:px-5 lg:py-4 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="font-serif text-lg italic leading-none text-[#B8965A]">
                0{index + 1}
              </span>
              <p className="text-[0.72rem] leading-snug text-[#5C4E42]">{pillar}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
