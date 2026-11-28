"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  FaChartLine,
  FaMagnifyingGlassChart,
  FaShareNodes,
  FaLaptopCode,
  FaRobot,
  FaFilterCircleDollar,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa6";

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  category: string;
  title: string;
  badge: string;
  description: string;
  features: string[];
  metricsHighlight: string;
}

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: "trafego-pago",
      icon: <FaChartLine size={24} className="text-[#1e6dff]" />,
      category: "trafego",
      title: "Gestão de Tráfego Pago",
      badge: "Alta Performance",
      description:
        "Campanhas altamente segmentadas nas plataformas Meta Ads e Google Ads. Estrutura contínua de testes A/B, redução do custo por lead e escala previsível.",
      features: [
        "Segmentação de público comprador",
        "Otimização diária de anúncios",
        "Criativos de alta retenção",
        "Remarketing estratégico e dinâmico",
      ],
      metricsHighlight: "Foco em Aquisição",
    },
    {
      id: "seo-posicionamento",
      icon: <FaMagnifyingGlassChart size={24} className="text-[#19c6ff]" />,
      category: "trafego",
      title: "SEO & Busca Orgânica",
      badge: "Autoridade no Google",
      description:
        "Otimização técnica para posicionar sua empresa nos primeiros resultados do Google. Atraia clientes altamente qualificados no momento exato de busca.",
      features: [
        "Auditoria técnica completa",
        "Palavras-chave de alta intenção",
        "Criação de conteúdo estratégico",
        "Otimização de presença local",
      ],
      metricsHighlight: "Tráfego Orgânico",
    },
    {
      id: "web-design",
      icon: <FaLaptopCode size={24} className="text-purple-400" />,
      category: "web",
      title: "Sites & Landing Pages",
      badge: "Alta Conversão",
      description:
        "Desenvolvimento de páginas ultra velozes, responsivas e construídas sob a engenharia da persuasão para transformar visitantes em agendamentos.",
      features: [
        "Design 100% exclusivo e moderno",
        "Carregamento ultra rápido (sub-1s)",
        "Copywriting orientado a vendas",
        "Rastreamento de pixels e métricas",
      ],
      metricsHighlight: "Engenharia de Vendas",
    },
    {
      id: "automacao-crm",
      icon: <FaRobot size={24} className="text-emerald-400" />,
      category: "automacao",
      title: "Automação & CRM (WhatsApp)",
      badge: "Atendimento 24/7",
      description:
        "Fluxos inteligentes no WhatsApp e automação de atendimento integrados ao seu CRM. Qualifique leads e direcione oportunidades instantaneamente.",
      features: [
        "Atendimento automático no WhatsApp",
        "Integração com sistemas de CRM",
        "Notificações diretas de novos leads",
        "Nutrição automatizada pós-contato",
      ],
      metricsHighlight: "Respostas Instantâneas",
    },
    {
      id: "social-media",
      icon: <FaShareNodes size={24} className="text-indigo-400" />,
      category: "branding",
      title: "Social Media & Branding",
      badge: "Posicionamento",
      description:
        "Construção de autoridade e posicionamento digital no Instagram. Conteúdos visuais envolventes e alinhados para elevar a percepção de valor da sua marca.",
      features: [
        "Design editorial refinado",
        "Roteiros estratégicos de vídeos",
        "Planejamento de calendário mensal",
        "Fortalecimento da identidade visual",
      ],
      metricsHighlight: "Autoridade de Marca",
    },
    {
      id: "funis-vsl",
      icon: <FaFilterCircleDollar size={24} className="text-teal-400" />,
      category: "web",
      title: "Funis de Vendas & VSL",
      badge: "Conversão Direct",
      description:
        "Estruturação de funis de vendas com vídeos persuasivos e páginas focadas em maximizar a retenção e fechamentos diretos de novos clientes.",
      features: [
        "Design de alta retenção visual",
        "Fluxo sem atrito de conversão",
        "Captura rápida de contatos",
        "Recuperação de contatos via WhatsApp",
      ],
      metricsHighlight: "Retenção Visual",
    },
  ];

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="servicos" className="py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)] relative">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#1e6dff]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Header Title */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#1e6dff] mb-2 block">
            Nossas Soluções Especializadas
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading mb-4 leading-tight">
            Serviços Desenhados Para{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">
              Aceleração Digital
            </span>
          </h2>
          <p className="text-base text-[var(--text-secondary)] font-normal">
            Estratégias integradas que unificam tráfego pago, plataformas de alta conversão e automação.
          </p>
        </AnimatedSection>

        {/* Filter Category Selector Tabs */}
        <AnimatedSection delay={0.15} className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl glass-panel border border-[var(--border-color)]">
            {[
              { id: "all", label: "Todos os Serviços" },
              { id: "trafego", label: "Tráfego & SEO" },
              { id: "web", label: "Web Design & Funis" },
              { id: "automacao", label: "Automação & CRM" },
              { id: "branding", label: "Social Media" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === tab.id
                    ? "bg-gradient-to-r from-[#1e6dff] to-[#19c6ff] text-white shadow-md shadow-[#1e6dff]/25"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Interactive Cards Grid with Hover Triggered Effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredCard(service.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative glass-panel p-8 rounded-3xl border border-[var(--border-color)] transition-all duration-300 hover:border-[#1e6dff]/60 hover:shadow-[0_15px_40px_rgba(30, 109, 255,0.15)] hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
              >
                {/* Hover Ambient Light Highlight */}
                <div
                  className={`absolute -top-20 -right-20 w-40 h-40 bg-[#1e6dff]/20 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
                    hoveredCard === service.id ? "opacity-100 scale-125" : "opacity-0"
                  }`}
                />

                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:border-[#1e6dff]/50 transition-all duration-300">
                      {service.icon}
                    </div>

                    <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#1e6dff]/10 border border-[#1e6dff]/30 text-[#19c6ff]">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-extrabold font-heading text-[var(--text-primary)] mb-3 group-hover:text-[#1e6dff] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] font-normal leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-6 text-xs text-[var(--text-primary)]">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0 text-[9px]">
                          <FaCheck />
                        </span>
                        <span className="font-medium text-[var(--text-secondary)]">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Highlight Metric & CTA */}
                <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between mt-auto">
                  <span className="text-xs font-extrabold text-[#1e6dff]">
                    {service.metricsHighlight}
                  </span>

                  <a
                    href="#contato"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[#1e6dff] transition-colors"
                  >
                    <span>Solicitar</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
