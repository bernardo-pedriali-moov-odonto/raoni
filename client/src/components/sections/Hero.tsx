import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp, microcopy } from "@/i18n/translations";
import { whatsappLink } from "@/config/siteConfig";
import { HeroLayout } from "@/components/HeroLayout";
import { PageHeroText } from "@/components/sections/PageHeroText";

export function Hero() {
  const { copy, locale } = useLocale();
  const labels = microcopy[locale];
  const { home } = copy;

  return (
    <HeroLayout
      id="hero"
      bgClassName="bg-[#FAF8F5]"
      footerClassName="border-b border-[#D6C7B7]/60 bg-[#FAF8F5]"
      pillars={labels.homePillars}
      backgroundSlot={
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 top-20 h-[35rem] w-[35rem] rounded-full border border-[#E8DDD1] opacity-55"
        />
      }
      left={
        <PageHeroText
          eyebrow={home.eyebrow}
          title={home.headline}
          description={home.subheadline}
          primary={{
            href: whatsappLink(localizedWhatsApp(locale, "default")),
            label: home.appointment,
            external: true,
          }}
          secondary={{ href: "#treatments", label: home.explore }}
        >
          <p className="mt-3.5 text-[0.72rem] leading-relaxed text-[#6E5D4E]">
            {copy.privateCare}
          </p>
          <div className="mt-3.5 w-full max-w-[35rem] border-l-2 border-[#B8965A] bg-[#F3ECE4] px-4 py-2.5 text-[0.72rem] leading-[1.55] text-[#5C4E42]">
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[.12em] text-[#8C735B]">
              {labels.internationalLabel}
            </span>
            {copy.international}
          </div>
        </PageHeroText>
      }
      right={
        <div className="relative w-full max-w-[35rem]">
          <img
            src="/images/clinica-planejamento.jpg"
            alt="Sala de planejamento da clínica Raoni, em Alphaville."
            loading="eager"
            className="h-[22rem] w-full rounded-3xl border border-[#D6C7B7] object-cover object-center shadow-[0_18px_45px_rgba(67,52,38,.12)] sm:h-[25rem] lg:h-[min(29rem,56svh)]"
          />
        </div>
      }
    />
  );
}
