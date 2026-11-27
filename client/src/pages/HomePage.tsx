import { useEffect } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { ClinicVideo } from "@/components/sections/ClinicVideo";
import { Treatments } from "@/components/sections/Treatments";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Specialist } from "@/components/sections/Specialist";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/config/siteConfig";
import { captureAttribution } from "@/lib/attribution";
import { useLocale } from "@/i18n/useLocale";
import { usePageMetadata } from "@/hooks/usePageMetadata";

export default function HomePage() {
  const { copy, locale } = useLocale();
  usePageMetadata(`Raoni Odontologia Estética | ${copy.home.eyebrow}`, copy.home.subheadline);
  useEffect(() => {
    captureAttribution();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "raoni-business-schema";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["Dentist", "MedicalClinic"],
      name: siteConfig.brandName,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: "Barueri",
        addressRegion: "SP",
        postalCode: siteConfig.address.zipCode,
        addressCountry: "BR",
      },
      areaServed: ["Alphaville", "Tamboré", "Barueri", "Santana de Parnaíba"],
      telephone: `+${siteConfig.whatsappNumber}`,
    });
    document.getElementById("raoni-business-schema")?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, [copy.home.eyebrow, copy.home.subheadline, copy.language, locale]);

  return (
    <main className="min-h-[100dvh] font-sans">
      <Navbar />
      <Hero />
      <Treatments />
      <Experience />
      <BeforeAfter />
      <ClinicVideo />
      <Specialist />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
