"use client";

import React from "react";
import AnimatedSection from "./AnimatedSection";
import HeroGrowthChart from "./HeroGrowthChart";
import { FaArrowRight, FaRocket, FaShield, FaStar } from "react-icons/fa6";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      {/* Background Ambient Glow Lights (Purple & Blue) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#1e6dff]/20 to-[#19c6ff]/20 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
        
        {/* Left Column: Conversion Copy & CTA */}
        <div className="lg:col-span-7 text-left">
          <AnimatedSection>
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#1e6dff]/30 bg-[#1e6dff]/10 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#1e6dff] animate-pulse" />
              <span className="text-[#19c6ff] text-xs font-extrabold tracking-widest uppercase">
                Montes Claros (MG) · Norte de Minas · Todo o Brasil
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight leading-[1.1] mb-6 text-wrap">
              <span className="block text-base sm:text-lg lg:text-xl font-bold tracking-normal text-[var(--text-secondary)] mb-3">
                Agência de Marketing Digital em Montes Claros
              </span>
              Sua Empresa Parou de Crescer?{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] via-[#19c6ff] to-[#19c6ff]">
                Nós Escalamos Suas Vendas.
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] font-normal max-w-[54ch] leading-relaxed mb-8">
              Tráfego pago, criação de sites, SEO, Google Meu Negócio e automação de WhatsApp trabalhando juntos para multiplicar a aquisição de clientes qualificados.
            </p>
          </AnimatedSection>

          {/* Key Value Highlights */}
          <AnimatedSection delay={0.25}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 text-xs font-semibold text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">✓</div>
                <span>Tráfego pago no Meta Ads & Google Ads</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">✓</div>
                <span>Funis e Landing Pages de Alta Conversão</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">✓</div>
                <span>Rastreamento e ROI 100% Mensurável</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">✓</div>
                <span>Automação e CRM via WhatsApp</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Action CTAs */}
          <AnimatedSection delay={0.35}>
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              {/* Main Prominent CTA Button in Purple/Blue Gradient */}
              <a
                href="#contato"
                className="group relative inline-flex items-center justify-center px-8 py-4 font-extrabold text-white text-base transition-all duration-300 rounded-2xl bg-gradient-to-r from-[#1e6dff] to-[#19c6ff] hover:shadow-[0_0_30px_rgba(30, 109, 255,0.45)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative flex items-center gap-3 tracking-wide">
                  <FaRocket className="text-purple-200" />
                  Agendar Diagnóstico Gratuito
                  <FaArrowRight className="group-hover:translate-x-1.5 transition-transform" />
                </span>
              </a>

              {/* Secondary CTA */}
              <a
                href="#servicos"
                className="inline-flex items-center justify-center px-6 py-4 font-bold text-xs tracking-wider uppercase text-[var(--text-primary)] border border-[var(--border-color)] bg-[var(--bg-card)] rounded-2xl hover:border-[#1e6dff]/40 transition-all duration-300"
              >
                Conhecer Soluções
              </a>
            </div>

            {/* Social Trust Rating Micro-bar */}
            <div className="mt-8 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <span className="font-semibold">
                Excelente avaliação por dezenas de empresas atendidas
              </span>
            </div>
          </AnimatedSection>
        </div>

        {/* Right Column: Interactive Looping Data Growth Visualization */}
        <div className="lg:col-span-5 w-full">
          <AnimatedSection delay={0.2}>
            <HeroGrowthChart />
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
}
