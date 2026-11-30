import { CircleHelp, ScanLine } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { PageHeroText } from "@/components/sections/PageHeroText";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { SpecialtyMedia } from "./SpecialtyMedia";
import { MobileHeroBackdrop } from "./MobileHeroBackdrop";
import { heroImageAlts } from "@/i18n/heroImageAlts";
type SpecialtySlug = "clinico-geral" | "lentes" | "implantes";
export function SpecialtyHero({ specialty, message }: { specialty: SpecialtySlug; message: string }) {
  const { locale, copy } = useLocale();
  const page = copy.specialty[specialty];
  const labels = microcopy[locale];
  const heroAlt = heroImageAlts[locale][specialty];
  const hero = siteConfig.specialtyAssets[specialty].hero;
  const expected = hero.split("/").pop()!;
  return <>
    <Navbar whatsappMessage={message}/>
    <section data-nav-theme="light" className="relative overflow-hidden bg-[#F3ECE4]">
      <MobileHeroBackdrop src={hero} alt={heroAlt} expected={expected}/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full border border-[#8C735B]/15"/>
      <div className="relative mx-auto grid max-w-[1280px] items-start gap-6 px-5 pb-8 pt-[88px] sm:px-10 md:gap-8 md:pb-10 md:pt-[96px] lg:grid-cols-[1.08fr_.92fr] lg:gap-10">
        <div className="relative z-10"><PageHeroText eyebrow={page.eyebrow} title={page.headline} description={page.subheadline}
          primary={{ href: whatsappLink(message), label: labels.specialtyTalk, external: true }}
          secondary={{ href: specialty === "clinico-geral" ? "#triagem" : specialty === "implantes" ? "#solucoes" : "#anatomia", label: labels.specialtyExplore }}>
          <p className="mt-4 text-[10px] leading-relaxed text-[#6E5D4E]">{copy.privateCare}</p>
          {specialty === "clinico-geral" && <div className="mt-6 flex flex-wrap gap-2"><span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/90 px-4 py-2.5 text-[9px] font-medium uppercase tracking-[.08em] text-[#8C735B]"><ScanLine size={14}/>{labels.camera}</span><span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/90 px-4 py-2.5 text-[9px] font-medium uppercase tracking-[.08em] text-[#8C735B]"><CircleHelp size={14}/>{labels.sedation}</span></div>}
        </PageHeroText></div>
        <figure className={`relative hidden w-full self-center lg:block ${specialty === "clinico-geral" ? "mx-auto max-w-[350px] [mask-image:linear-gradient(90deg,transparent,black_10%)]" : specialty === "implantes" ? "mx-auto max-w-[520px] [mask-image:radial-gradient(ellipse_at_center,black_44%,transparent_74%)]" : "overflow-hidden rounded-2xl border border-[#D6C7B7] bg-[#F2EEE7] p-6"}`}>
          <SpecialtyMedia src={hero} alt={heroAlt} expected={expected} loading="eager" className={specialty === "clinico-geral" ? "aspect-[578/1024] w-full" : specialty === "implantes" ? "aspect-[6/5] max-h-[440px] w-full" : "aspect-[4/5] w-full rounded-xl"}/>
        </figure>
      </div>
      <div className="grid border-t border-[#D6C7B7] sm:grid-cols-2 lg:grid-cols-4">{page.pillars.map((pillar, index) => <div key={pillar} className="flex min-h-[70px] items-center gap-3 border-b border-[#D6C7B7] px-5 py-3 sm:min-h-[85px] sm:border-r sm:px-7"><span className="specialty-serif text-lg italic text-[#B8965A]">0{index + 1}</span><p className="text-[10px] leading-relaxed text-[#5C4E42]">{pillar}</p></div>)}</div>
    </section>
  </>;
}
