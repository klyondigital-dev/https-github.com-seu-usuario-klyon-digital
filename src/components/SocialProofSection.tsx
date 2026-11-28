"use client";

import React from "react";
import AnimatedSection from "./AnimatedSection";
import { FaChartLine, FaRobot, FaBullseye, FaShield } from "react-icons/fa6";
import { FaMeta, FaGoogle, FaInstagram, FaWhatsapp } from "react-icons/fa6";

export default function SocialProofSection() {
  const platforms = [
    {
      name: "Meta Ads",
      desc: "Anúncios no Facebook & Instagram",
      icon: <FaMeta size={36} className="text-[#19c6ff]" />,
      badge: "Anúncios & Tráfego",
    },
    {
      name: "Google Ads",
      desc: "Pesquisa, Display & YouTube Ads",
      icon: <FaGoogle size={34} className="text-[#ea4335]" />,
      badge: "Rede de Pesquisa",
    },
    {
      name: "Instagram",
      desc: "Branding, Reels & Posicionamento",
      icon: <FaInstagram size={36} className="text-[#e1306c]" />,
      badge: "Engajamento",
    },
    {
      name: "WhatsApp",
      desc: "Automação & Conversão Direct",
      icon: <FaWhatsapp size={38} className="text-[#25d366]" />,
      badge: "Funil de Vendas",
    },
  ];

  const pillars = [
    {
      icon: <FaBullseye size={22} className="text-[#1e6dff]" />,
      title: "Tráfego Cirúrgico",
      desc: "Segmentação avançada para atingir apenas pessoas com intenção real de compra.",
    },
    {
      icon: <FaRobot size={22} className="text-[#19c6ff]" />,
      title: "Automação & WhatsApp",
      desc: "Fluxos de atendimento instantâneo para não perder nenhum lead qualificado.",
    },
    {
      icon: <FaChartLine size={22} className="text-emerald-500" />,
      title: "Engenharia de Conversão",
      desc: "Landing pages velozes e copys persuasivas focadas em gerar agendamentos.",
    },
  ];

  return (
    <section id="social-proof" className="py-20 bg-[var(--bg-main)] border-y border-[var(--border-color)] relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        
        {/* Section Title */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#1e6dff] mb-2 block">
            Ecossistema de Performance
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading">
            Plataformas Dominadas
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-2">
            Estratégias otimizadas para gerar escala e conversão nos principais canais do mercado.
          </p>
        </AnimatedSection>

        {/* Exclusive 4 Platforms Showcase (Meta Ads, Google Ads, Instagram, WhatsApp) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {platforms.map((p, idx) => (
            <AnimatedSection key={idx} delay={0.1 * idx}>
              <div className="glass-panel p-6 rounded-3xl border border-[var(--border-color)] hover:border-[#1e6dff]/50 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden h-full flex flex-col justify-between text-center items-center">
                {/* Glow highlight */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#1e6dff]/10 to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform" />

                <div className="w-16 h-16 rounded-2xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center mb-5 shadow-inner group-hover:scale-110 transition-transform">
                  {p.icon}
                </div>

                <h3 className="text-lg font-extrabold font-heading text-[var(--text-primary)] mb-1 group-hover:text-[#1e6dff] transition-colors">
                  {p.name}
                </h3>

                <p className="text-xs text-[var(--text-secondary)] font-normal leading-relaxed mb-4">
                  {p.desc}
                </p>

                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#1e6dff]/10 border border-[#1e6dff]/30 text-[#19c6ff] mt-auto">
                  {p.badge}
                </span>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Qualitative Excellence Pillars (Replacing Saturated Revenue Counters) */}
        <AnimatedSection delay={0.3}>
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-[var(--border-color)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillars.map((item, pIdx) => (
                <div key={pIdx} className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold font-heading text-[var(--text-primary)] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
