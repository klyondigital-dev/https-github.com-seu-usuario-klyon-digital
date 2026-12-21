import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import ServicesSection from "@/components/ServicesSection";
import RoiCalculatorSection from "@/components/RoiCalculatorSection";
import MethodologySection from "@/components/MethodologySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import ServiceLinksSection from "@/components/ServiceLinksSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";

export const metadata: Metadata = {
  alternates: { canonical: "https://klyondigital.com.br/" },
};

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col selection:bg-[#1e6dff] selection:text-white">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main One-Page Conversion Funnel Content */}
      <main className="flex-1">
        {/* 1. Hero Section (Above the fold) */}
        <HeroSection />

        {/* 2. Plataformas Dominadas & Pilares de Excelência */}
        <SocialProofSection />

        {/* 3. Nossas Soluções & Arsenal de Serviços */}
        <ServicesSection />

        {/* 4. Ferramenta Interativa: Simulador de Potencial de Tráfego */}
        <RoiCalculatorSection />

        {/* 5. Metodologia de Atuação em 4 Passos */}
        <MethodologySection />

        {/* 6. Depoimentos Reais de Médicos, Advogados e Dentistas */}
        <TestimonialsSection />

        {/* 7. Serviços em Montes Claros + blog (links internos para SEO) */}
        <ServiceLinksSection />

        {/* 8. Perguntas Frequentes (FAQ) */}
        <FaqSection />

        {/* 8. Formulário Interativo de Diagnóstico Gratuito */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsapp />
    </div>
  );
}
