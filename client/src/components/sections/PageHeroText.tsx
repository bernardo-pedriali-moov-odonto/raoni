import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

type Action = { href: string; label: string; external?: boolean };

export function PageHeroText({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primary: Action;
  secondary: Action;
  children?: ReactNode;
}) {
  return (
    <div className="relative z-10 flex w-full flex-col items-start text-left">
      <FadeIn direction="none">
        <p className="mb-4 text-xs font-semibold uppercase leading-4 tracking-[0.22em] text-[#8C735B]">
          {eyebrow}
        </p>
      </FadeIn>
      <FadeIn direction="none" delay={0.05}>
        <h1 className="mb-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#2E241C] text-balance sm:text-[2.75rem] lg:text-[3.1rem] xl:text-[3.35rem]">
          {title}
        </h1>
      </FadeIn>
      <FadeIn direction="none" delay={0.1}>
        <p className="mb-7 max-w-xl text-base leading-relaxed text-[#5C4E42] lg:text-[1.05rem]">
          {description}
        </p>
      </FadeIn>
      <FadeIn
        direction="none"
        delay={0.14}
        className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
      >
        <a
          href={primary.href}
          {...(primary.external ? { target: "_blank", rel: "noreferrer" } : {})}
          className="booking-pop inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#8C735B] px-6 text-[10px] font-semibold uppercase tracking-[.14em] text-[#FAF8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B]"
        >
          {primary.label}
          <ArrowUpRight size={15} />
        </a>
        <a
          href={secondary.href}
          className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#BFAF9D] px-6 text-[10px] font-semibold uppercase tracking-[.14em] text-[#755E49] transition-colors hover:bg-[#E8DDD1]"
        >
          {secondary.label}
          <ArrowDown size={14} />
        </a>
      </FadeIn>
      {children}
    </div>
  );
}
