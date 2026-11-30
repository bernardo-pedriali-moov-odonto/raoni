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
import { captureAttribution } from "@/lib/attribution";
import { useLocale } from "@/i18n/useLocale";
import { usePageMetadata } from "@/hooks/usePageMetadata";

export default function HomePage() {
  const { copy } = useLocale();
  usePageMetadata(`Raoni Odontologia Estética | ${copy.home.eyebrow}`, copy.home.subheadline);
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <main className="min-h-[100dvh] font-sans">
      <Navbar />
      <h1 className="sr-only">{copy.home.headline}</h1>
      <Hero />
      <Treatments />
      <ClinicVideo variant="home" />
      <Experience />
      <BeforeAfter />
      <Specialist />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
