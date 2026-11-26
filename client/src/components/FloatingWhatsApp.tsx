import { WhatsAppIcon as FaWhatsapp } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/config/siteConfig";

export function FloatingWhatsApp({ message }: { message?: string } = {}) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a equipe Raoni pelo WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#D6C7B7] bg-[#8C735B] text-[#FAF8F5] shadow-[0_8px_24px_rgba(74,55,38,.18)] transition-transform hover:scale-105 hover:bg-[#755E49] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C735B] md:bottom-7 md:right-7">
      <FaWhatsapp size={23} aria-hidden="true" focusable="false" />
    </a>
  );
}
