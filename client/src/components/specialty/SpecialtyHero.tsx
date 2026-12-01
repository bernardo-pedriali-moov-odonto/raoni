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
      <p className="mt-4 text-[11px] leading-relaxed text-[#6E5D4E]">
        {copy.privateCare}
      </p>
      {specialty === "clinico-geral" && (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[.08em] text-[#8C735B]">
            <ScanLine size={14} />
            {labels.camera}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C7B7] bg-[#FAF8F5]/95 px-4 py-2 text-[10px] font-medium uppercase tracking-[.08em] text-[#8C735B]">
            <CircleHelp size={14} />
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
              className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full border border-[#8C735B]/15"
            />
          }
          left={leftContent}
          right={
            <figure className="w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#D6C7B7] bg-[#F2EEE7] p-3">
              <SpecialtyMedia
                src={hero}
                alt={heroAlt}
                expected={expected}
                loading="eager"
                className="h-[380px] w-full rounded-xl lg:h-[440px] xl:h-[480px]"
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
            className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full border border-[#8C735B]/15"
          />
        }
        left={leftContent}
        right={
          <div className="flex w-full justify-center lg:justify-end">
            <figure className="w-full max-w-[440px] [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_76%)]">
              <SpecialtyMedia
                src={hero}
                alt={heroAlt}
                expected={expected}
                loading="eager"
                className="h-[360px] w-full lg:h-[420px]"
                imgClassName="h-full w-full object-cover object-center"
              />
            </figure>
          </div>
        }
      />
    </>
  );
}
