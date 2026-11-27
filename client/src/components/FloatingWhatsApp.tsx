import { WhatsAppIcon as FaWhatsapp } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/config/siteConfig";
import { useLocale } from "@/i18n/useLocale";
import { localizedWhatsApp } from "@/i18n/translations";

export function FloatingWhatsApp({ message }: { message?: string } = {}) {
  const { copy, locale } = useLocale();
  const localizedMessage = message || localizedWhatsApp(locale, "default");
  return (
    <a href={whatsappLink(localizedMessage)} target="_blank" rel="noopener noreferrer" aria-label={copy.whatsappAria} className="booking-pop fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#D6C7B7] bg-[#8C735B] text-[#FAF8F5] shadow-[0_8px_24px_rgba(74,55,38,.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B] md:bottom-7 md:right-7">
      <FaWhatsapp size={23} aria-hidden="true" focusable="false" />
    </a>
  );
}
