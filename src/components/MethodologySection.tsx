"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  FaMagnifyingGlass,
  FaChess,
  FaRocket,
  FaChartSimple,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa6";

interface Step {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
  deliverables: string[];
}

export default function MethodologySection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: Step[] = [
    {
      number: "01",
      title: "Diagnóstico 360°",
      subtitle: "Análise Inicial & Mapeamento",
      icon: <FaMagnifyingGlass size={22} className="text-[#7c3aed]" />,
      description:
        "Analisamos a presença digital da sua empresa, mercado concorrente e estrutura atual de anúncios. Identificamos os pontos exatos de otimização e o caminho estratégico para captação de clientes.",
      deliverables: [
        "Auditoria de contas de anúncios",
        "Análise de concorrência e público",
        "Mapeamento de taxa de conversão",
        "Relatório de oportunidades de crescimento",
      ],
    },
    {
      number: "02",
      title: "Estratégia & Arquitetura",
      subtitle: "Planejamento de Mídia & Criativos",
      icon: <FaChess size={22} className="text-[#0ea5e9]" />,
      description:
        "Elaboramos o plano de aquisição completo: definição de públicos, desenvolvimento de landing page otimizada, criação de criativos para anúncios e copywriting voltado à persuasão.",
      deliverables: [
        "Plano de Mídia & Alocação de verba",
        "Criação de Anúncios & Textos persuasivos",
        "Desenvolvimento de Landing Page",
        "Configuração de rastreamento de dados",
      ],
    },
    {
      number: "03",
      title: "Execução & Lançamento",
      subtitle: "Tráfego Pago & Ativação",
      icon: <FaRocket size={22} className="text-emerald-400" />,
      description:
        "Ativamos as campanhas de tráfego pago nas plataformas Meta Ads e Google Ads com segmentação focada. Conectamos os fluxos de atendimento automático e WhatsApp.",
      deliverables: [
        "Lançamento e segmentação de campanhas",
        "Testes A/B de formatos e títulos",
        "Integração com WhatsApp e CRM",
        "Validação do fluxo de atendimento",
      ],
    },
    {
      number: "04",
      title: "Escala & Otimização",
      subtitle: "Inteligência de Dados & Acompanhamento",
      icon: <FaChartSimple size={22} className="text-purple-400" />,
      description:
        "Acompanhamos o desempenho das campanhas continuamente. Otimizamos custos por conversão e ajustamos os anúncios de melhor desempenho para manter resultados consistentes.",
      deliverables: [
        "Otimização contínua de anúncios",
        "Acompanhamento claro de métricas",
        "Relatórios periódicos de performance",
        "Reuniões de alinhamento estratégico",
      ],
    },
  ];

  return (
    <section id="metodo" className="py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)] relative overflow-hidden">
      {/* Background Ambient Parallax Lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#7c3aed]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Title Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#7c3aed] mb-2 block">
            Método de Atuação
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading mb-4 leading-tight">
            Metodologia Klyon em{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]">
              4 Passos Estratégicos
            </span>
          </h2>
          <p className="text-base text-[var(--text-secondary)] font-normal">
            Um processo estruturado para organizar seu tráfego pago e converter oportunidades em atendimentos.
          </p>
        </AnimatedSection>

        {/* Step Selector Horizontal Timeline Bar */}
        <AnimatedSection delay={0.1} className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  activeStep === idx
                    ? "glass-panel border-[#7c3aed] shadow-lg shadow-[#7c3aed]/15"
                    : "glass-panel border-[var(--border-color)] hover:border-[var(--text-secondary)] opacity-70 hover:opacity-100"
                }`}
              >
                {/* Active Indicator Top Line */}
                {activeStep === idx && (
                  <motion.div
                    layoutId="activeTimelineBar"
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]"
                  />
                )}

                <div className="flex items-center justify-between mb-3">
                  <span className={`text-2xl font-extrabold font-heading ${activeStep === idx ? "text-[#7c3aed]" : "text-[var(--text-muted)]"}`}>
                    {s.number}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center">
                    {s.icon}
                  </div>
                </div>

                <h3 className="text-sm font-extrabold font-heading text-[var(--text-primary)]">
                  {s.title}
                </h3>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Active Step Visual Showcase Card */}
        <AnimatedSection delay={0.2}>
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[var(--border-color)] relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Step Left Detail Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/30 text-[#a855f7] text-xs font-extrabold uppercase tracking-widest mb-4">
                <span>Passo {steps[activeStep].number}</span> • <span>{steps[activeStep].subtitle}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-[var(--text-primary)] mb-4">
                {steps[activeStep].title}
              </h3>

              <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-8">
                {steps[activeStep].description}
              </p>

              {/* Deliverables Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {steps[activeStep].deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0 text-xs">
                      <FaCheck />
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)]">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contato"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#7c3aed]/25 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span>Solicitar Diagnóstico</span>
                <FaArrowRight />
              </a>
            </div>

            {/* Step Right Visual Graphic Simulation */}
            <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)]">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-color)] text-xs font-bold text-[var(--text-secondary)]">
                <span>Status da Etapa</span>
                <span className="text-emerald-500 flex items-center gap-1">
                  ● Ativo & Otimizado
                </span>
              </div>

              {/* Dynamic visual simulation graphic */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Evolução do Processo</span>
                    <span className="text-[#7c3aed]">{(activeStep + 1) * 25}%</span>
                  </div>
                  <div className="w-full bg-[var(--bg-main)] h-2 rounded-full overflow-hidden">
                    <motion.div
                      key={activeStep}
                      initial={{ width: 0 }}
                      animate={{ width: `${(activeStep + 1) * 25}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between">
                  <span className="text-xs text-[var(--text-secondary)] font-medium">Implementação inicial</span>
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">Rápida e Estruturada</span>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-between">
                  <span className="text-xs text-[var(--text-secondary)] font-medium">Alinhamento de equipe</span>
                  <span className="text-xs font-extrabold text-emerald-500">Transparente</span>
                </div>
              </div>
            </div>

          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
