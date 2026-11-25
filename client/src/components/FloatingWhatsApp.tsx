import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/config/siteConfig";

export function FloatingWhatsApp({ message }: { message?: string } = {}) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a equipe Raoni pelo WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#d4b87a]/50 bg-[#18181a] text-[#d4b87a] shadow-[0_8px_24px_rgba(24,24,26,.2)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8965a] md:bottom-7 md:right-7">
      <FaWhatsapp size={23} aria-hidden="true" focusable="false" />
    </a>
  );
}
