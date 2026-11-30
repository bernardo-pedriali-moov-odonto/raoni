import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { InternalLink } from "@/components/InternalLink";
import { whatsappLink } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp } from "@/i18n/translations";

function DentalIcon({ index }: { index: number }) {
  const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.45, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const icons = [
    <><path {...base} d="M3 8.5c2.4-3.1 5.4-4.7 9-4.7s6.6 1.6 9 4.7"/><path {...base} d="M4.2 10.2v4.4c0 1.3 1 2.3 2.3 2.3h11c1.3 0 2.3-1 2.3-2.3v-4.4M7 11.5v3m5-3v3m5-3v3"/><path {...base} d="M7 20h10"/></>,
    <><path {...base} d="M7 3.5h10l-1.2 3.2H8.2L7 3.5Zm1.2 4.2 1 3.4h6.6l1-3.4M9.2 11.2l.5 3.2h4.6l.5-3.2M10 14.4l.4 3.2h3.2l.4-3.2M11 17.6v3m2-3v3"/></>,
    <><path {...base} d="M6 4.5c.5 5.1 1.3 10.8 3.3 14.8.5 1 1.5.7 1.8-.4l.9-3.2c.2-.8 1.5-.8 1.7 0l.9 3.2c.3 1.1 1.3 1.4 1.8.4 2-4 2.8-9.7 3.3-14.8"/><path {...base} d="M5 4h14M8 7h8"/></>,
    <><path {...base} d="M17 3.7c-2.2 0-3.2 1.2-5 1.2s-2.8-1.2-5-1.2C3.4 3.7 2 6.8 2.8 10c.9 3.3 2.7 8.5 5 9.6 1.5.7 2-5.2 4.2-5.2s2.7 5.9 4.2 5.2c2.3-1.1 4.1-6.3 5-9.6.8-3.2-.6-6.3-4.2-6.3Z"/><path {...base} d="m17.4 4.1 1.2-1.2m1.2 3h1.8"/></>,
    <><path {...base} d="M4 7c3.1-3.5 12.9-3.5 16 0v8c-3.1 3.5-12.9 3.5-16 0V7Z"/><path {...base} d="M6.5 8.3c2.3-1.9 8.7-1.9 11 0v5.4c-2.3 1.9-8.7 1.9-11 0V8.3Z"/><path {...base} d="M8 9.5v3m4-3v3m4-3v3"/></>,
    <><path {...base} d="M17 3.7c-2.2 0-3.2 1.2-5 1.2s-2.8-1.2-5-1.2C3.4 3.7 2 6.8 2.8 10c.9 3.3 2.7 8.5 5 9.6 1.5.7 2-5.2 4.2-5.2s2.7 5.9 4.2 5.2c2.3-1.1 4.1-6.3 5-9.6.8-3.2-.6-6.3-4.2-6.3Z"/><path {...base} d="M12 13.8v5M12 13.8l-2 3m2-3 2 3"/></>,
    <><path {...base} d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z"/><path {...base} d="m4.5 8.8 7.5 4.3 7.5-4.3M12 13v7M9 5.8l8 4.6"/></>,
    <><path {...base} d="M3 6.5c2.2 0 3.7 1.3 4.7 3.4 1 2.3 2.3 3.5 4.3 3.5s3.3-1.2 4.3-3.5c1-2.1 2.5-3.4 4.7-3.4"/><path {...base} d="M4 17.5c2.5 0 3.8-1.3 4.7-3.4M20 17.5c-2.5 0-3.8-1.3-4.7-3.4"/><circle {...base} cx="12" cy="11" r="1.4"/></>,
  ];
  return <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">{icons[index]}</svg>;
}
const treatmentKeys = ["reabilitacao", "implantes", "facetas", "lpClinicoGeral", "alinhadores", "endodontia", "reabilitacao", "reabilitacao"];
export function Treatments() {
  const { copy, pathFor, locale } = useLocale();
  return <section id="treatments" data-nav-theme="light" className="bg-[#FAF8F5] pb-20 pt-8 md:pb-28 md:pt-12">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <FadeIn className="mb-10 max-w-3xl md:mb-14"><span className="editorial-label">{copy.treatments.eyebrow}</span><h2 className="section-title mt-5 text-[#2E241C]">{copy.treatments.title}</h2><p className="mt-5 max-w-2xl text-sm leading-[1.9] text-[#5C4E42]">{copy.treatments.intro}</p></FadeIn>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {copy.treatments.items.map((item, index) => {
          const route = item.slug ? pathFor(item.slug as "clinico-geral" | "lentes" | "implantes") : undefined;
          const message = localizedWhatsApp(locale, treatmentKeys[index]);
          const inner = <><div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3ECE4] text-[#8C735B]"><DentalIcon index={index}/></div><h3 className="mt-6 min-h-[3.3rem] text-[16px] font-semibold leading-[1.4] text-[#2E241C]">{item.title}</h3><p className="mt-2 flex-1 text-xs leading-[1.8] text-[#6E5D4E]">{item.description}</p><span className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.13em] text-[#8C735B]">{route ? copy.treatments.learn : copy.treatments.wa}<ArrowUpRight size={13}/></span></>;
          return <FadeIn key={item.title} delay={index * .035}><article className="flex min-h-[250px] flex-col border border-[#D6C7B7] bg-[#FBF9F6] p-5 transition-colors hover:border-[#8C735B] sm:p-6">
            {route ? <InternalLink href={route} aria-label={`${copy.treatments.learn}: ${item.title}`} className="flex flex-1 flex-col">{inner}</InternalLink> : <a href={whatsappLink(message)} target="_blank" rel="noreferrer" aria-label={`${copy.treatments.wa}: ${item.title}`} className="flex flex-1 flex-col">{inner}</a>}
          </article></FadeIn>;
        })}
      </div>
    </div>
  </section>;
}
