import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";
import { PageHeroText } from "@/components/sections/PageHeroText";

export function Hero() {
  const { copy, locale } = useLocale();
  const labels = microcopy[locale];
  const { home } = copy;

  return (
    <section id="hero" data-nav-theme="light" className="relative overflow-hidden bg-[#FAF8F5] pt-[96px] md:pt-[100px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[560px] w-[560px] rounded-full border border-[#E8DDD1] opacity-55" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 pb-7 sm:px-10 md:gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-12 lg:pb-8">
        <div className="pt-0">
          <PageHeroText
            eyebrow={home.eyebrow}
            title={home.headline}
            description={home.subheadline}
            primary={{ href: "#agendar", label: home.appointment }}
            secondary={{ href: "#treatments", label: home.explore }}
          >
            <p className="mt-4 text-[10px] leading-relaxed text-[#6E5D4E]">{copy.privateCare}</p>
            <div className="mt-6 border-l-2 border-[#B8965A] bg-[#F3ECE4] px-4 py-3 text-[10px] leading-[1.7] text-[#5C4E42] sm:mt-8">
              <span className="block font-semibold uppercase tracking-[.12em] text-[#8C735B]">{labels.internationalLabel}</span>
              {copy.international}
            </div>
          </PageHeroText>
        </div>
        <div className="relative mx-auto w-full max-w-[570px] lg:mr-0">
          <img
            src="/images/clinica-planejamento.jpg"
            alt="Sala de planejamento da clínica Raoni, em Alphaville."
            loading="eager"
            className="h-[280px] w-full rounded-3xl border border-[#D6C7B7] object-cover object-center shadow-[0_18px_45px_rgba(67,52,38,.12)] sm:h-[320px] lg:h-[360px]"
          />
        </div>
      </div>
    </section>
  );
}
