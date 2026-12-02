import { CircleHelp, ScanLine } from "lucide-react";
import { HeroLayout } from "@/components/HeroLayout";
import { Navbar } from "@/components/sections/Navbar";
import { PageHeroText } from "@/components/sections/PageHeroText";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";
import { siteConfig, whatsappLink } from "@/config/siteConfig";
import { heroImageAlts } from "@/i18n/heroImageAlts";
import { SpecialtyMedia } from "./SpecialtyMedia";

type SpecialtySlug = "clinico-geral" | "lentes" | "implantes";

export function SpecialtyHero({
  specialty,
  message,
}: {
  specialty: SpecialtySlug;
  message: string;
}) {
  const { locale, copy } = useLocale();
  const page = copy.specialty[specialty];
  const labels = microcopy[locale];
  const heroAlt = heroImageAlts[locale][specialty];
  const hero = siteConfig.specialtyAssets[specialty].hero;
  const expected = hero.split("/").pop()!;

  const secondaryHref =
    specialty === "clinico-geral"
      ? "#triagem"
      : specialty === "implantes"
        ? "#solucoes"
        : "#resultados";

  const leftContent = (
    <PageHeroText
      eyebrow={page.eyebrow}
      title={page.headline}
      description={page.subheadline}
      primary={{
        href: whatsappLink(message),
        label: labels.specialtyTalk,
        external: true,
      }}
      secondary={{ href: secondaryHref, label: labels.specialtyExplore }}
    >
      <p className="mt-3.5 text-[0.72rem] leading-relaxed text-[#6E5D4E]">
        {copy.privateCare}
      </p>
      {specialty === "clinico-geral" && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/95 px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[.08em] text-[#8C735B]">
            <ScanLine className="h-[0.9rem] w-[0.9rem]" />
            {labels.camera}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/95 px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[.08em] text-[#8C735B]">
            <CircleHelp className="h-[0.9rem] w-[0.9rem]" />
            {labels.sedation}
          </span>
        </div>
      )}
    </PageHeroText>
  );

  if (specialty === "clinico-geral") {
    return (
      <>
        <Navbar whatsappMessage={message} />
        <HeroLayout
          bgClassName="bg-[#F3ECE4]"
          footerClassName="bg-[#F3ECE4]/95"
          pillars={page.pillars}
          backgroundSlot={
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[56%]">
              <SpecialtyMedia
                src={hero}
                alt={heroAlt}
                expected={expected}
                loading="eager"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-[center_28%] lg:object-[center_30%]"
                placeholderClassName="bg-[#F3ECE4] text-[#8C735B]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 lg:hidden"
                style={{
                  background:
                    "linear-gradient(to top, var(--bg-hero) 0%, rgba(243, 236, 228, 0.45) 28%, transparent 58%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden lg:block"
                style={{
                  background:
                    "linear-gradient(to right, var(--bg-hero) 0%, var(--bg-hero) 14%, rgba(243, 236, 228, 0.72) 34%, rgba(243, 236, 228, 0.16) 50%, transparent 64%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden lg:block"
                style={{
                  background:
                    "linear-gradient(to top, var(--bg-hero) 0%, rgba(243, 236, 228, 0.35) 14%, transparent 28%)",
                }}
              />
            </div>
          }
          left={leftContent}
        />
      </>
    );
  }

  if (specialty === "lentes") {
    return (
      <>
        <Navbar whatsappMessage={message} />
        <HeroLayout
          bgClassName="bg-[#F3ECE4]"
          footerClassName="bg-[#F3ECE4]/95"
          pillars={page.pillars}
          backgroundSlot={
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-40 top-10 h-[31rem] w-[31rem] rounded-full border border-[#8C735B]/15"
            />
          }
          left={leftContent}
          right={
            <figure className="w-full max-w-[32rem] overflow-hidden rounded-2xl border border-[#D6C7B7] bg-[#F2EEE7] p-3">
              <SpecialtyMedia
                src={hero}
                alt={heroAlt}
                expected={expected}
                loading="eager"
                className="h-[22rem] w-full rounded-xl sm:h-[25rem] lg:h-[min(29rem,56svh)]"
                imgClassName="h-full w-full object-cover object-center"
              />
            </figure>
          }
        />
      </>
    );
  }

  return (
    <>
      <Navbar whatsappMessage={message} />
      <HeroLayout
        bgClassName="bg-[#F3ECE4]"
        footerClassName="bg-[#F3ECE4]/95"
        pillars={page.pillars}
        backgroundSlot={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-[31rem] w-[31rem] rounded-full border border-[#8C735B]/15"
          />
        }
        left={leftContent}
        right={
          <div className="flex w-full justify-center lg:justify-end">
            <figure className="w-full max-w-[29rem] [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_76%)]">
              <SpecialtyMedia
                src={hero}
                alt={heroAlt}
                expected={expected}
                loading="eager"
                className="h-[21rem] w-full sm:h-[24rem] lg:h-[min(27rem,54svh)]"
                imgClassName="h-full w-full object-cover object-center"
              />
            </figure>
          </div>
        }
      />
    </>
  );
}
