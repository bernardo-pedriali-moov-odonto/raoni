import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
type Action = { href: string; label: string; external?: boolean };
export function PageHeroText({ eyebrow, title, description, primary, secondary, children }: {
  eyebrow: string;
  title: string;
  description: string;
  primary: Action;
  secondary: Action;
  children?: ReactNode;
}) {
  return <div className="relative z-10">
    <FadeIn><p className="page-hero-eyebrow specialty-label text-[#8C735B]">{eyebrow}</p></FadeIn>
    <FadeIn delay={.08}><h1 className="page-hero-title specialty-serif mt-4 max-w-[690px] font-normal leading-[.96] tracking-[-.045em] text-[#2E241C] md:mt-5">{title}</h1></FadeIn>
    <FadeIn delay={.16}><p className="page-hero-paragraph max-w-[610px] text-[13px] leading-[1.9] text-[#5C4E42] sm:text-sm">{description}</p></FadeIn>
    <FadeIn delay={.24} className="mt-7 flex flex-col gap-3 sm:flex-row">
      <a href={primary.href} {...(primary.external ? { target: "_blank", rel: "noreferrer" } : {})} className="booking-pop inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-[#8C735B] px-6 text-[9px] font-semibold uppercase tracking-[.14em] text-[#FAF8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B]">{primary.label}<ArrowUpRight size={15}/></a>
      <a href={secondary.href} className="inline-flex min-h-14 items-center justify-center gap-3 border border-[#BFAF9D] px-6 text-[9px] font-semibold uppercase tracking-[.14em] text-[#755E49] transition-colors hover:bg-[#E8DDD1]">{secondary.label}<ArrowDown size={14}/></a>
    </FadeIn>
    {children}
  </div>;
}
