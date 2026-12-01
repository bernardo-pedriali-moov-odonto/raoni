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
      className={`relative flex flex-col justify-between overflow-hidden pt-[var(--header-height)] lg:min-h-[100svh] 2xl:max-h-[920px] ${bgClassName}`}
    >
      {backgroundSlot}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-6 pt-10 sm:px-6 md:pt-12 lg:px-8 lg:pb-8 lg:pt-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start text-left lg:col-span-6">
            {left}
          </div>
          {right !== undefined && (
            <div className="flex items-start justify-end lg:col-span-6">
              {right}
            </div>
          )}
        </div>
      </div>

      <div
        className={`relative z-10 mt-auto border-t border-[#D6C7B7]/60 ${footerClassName}`}
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-[#D6C7B7]/50 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {pillars.map((pillar, index) => (
            <div
              key={pillar}
              className="flex items-center gap-3 py-4 sm:px-3 lg:px-5 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="font-serif text-lg italic leading-none text-[#B8965A]">
                0{index + 1}
              </span>
              <p className="text-[11px] leading-snug text-[#5C4E42]">{pillar}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
