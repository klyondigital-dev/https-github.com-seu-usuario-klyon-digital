"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  FaCalculator,
  FaChartLine,
  FaArrowRight,
  FaBullseye,
  FaUserCheck,
  FaWhatsapp,
  FaRotateRight,
} from "react-icons/fa6";

interface SegmentConfig {
  id: string;
  name: string;
  avgCpl: number; // Cost per lead estimate
  conversionRate: number; // Lead to client conversion rate (%)
}

export default function RoiCalculatorSection() {
  const segments: SegmentConfig[] = [
    { id: "saude", name: "Clínica Médica / Odonto", avgCpl: 18, conversionRate: 0.12 },
    { id: "advocacia", name: "Advocacia & Jurídico", avgCpl: 35, conversionRate: 0.15 },
    { id: "ecommerce", name: "E-commerce / Produtos", avgCpl: 12, conversionRate: 0.05 },
    { id: "servicos", name: "Serviços B2B / Consultoria", avgCpl: 28, conversionRate: 0.18 },
  ];

  const [selectedSegment, setSelectedSegment] = useState<SegmentConfig>(segments[0]);
  const [adSpend, setAdSpend] = useState<number>(3000);
  const [ticketValue, setTicketValue] = useState<number>(1500);

  // Calculations
  const estimatedLeads = Math.round(adSpend / selectedSegment.avgCpl);
  const estimatedClients = Math.max(1, Math.round(estimatedLeads * selectedSegment.conversionRate));
  const estimatedRevenue = estimatedClients * ticketValue;
  const estimatedRoi = Math.max(1.5, +(estimatedRevenue / adSpend).toFixed(1));

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(val);

  const handleWhatsappLead = () => {
    const text = encodeURIComponent(
      `*Simulação de Potencial de Tráfego - Klyon Digital*\n\n` +
        `🏢 *Segmento:* ${selectedSegment.name}\n` +
        `💰 *Investimento em Anúncios:* ${formatCurrency(adSpend)}/mês\n` +
        `🏷️ *Ticket Médio:* ${formatCurrency(ticketValue)}\n` +
        `🎯 *Leads Estimados:* ~${estimatedLeads} contatos\n` +
        `🚀 *Faturamento Estimado:* ${formatCurrency(estimatedRevenue)}\n\n` +
        `Gostaria de validar esse estudo de viabilidade para minha empresa.`
    );
    window.open(`https://wa.me/5538991568703?text=${text}`, "_blank");
  };

  return (
    <section id="simulador" className="py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)] relative overflow-hidden">
      {/* Ambient Lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#7c3aed]/15 to-[#0ea5e9]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Title Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/30 text-[#a855f7] text-xs font-extrabold uppercase tracking-widest mb-4">
            <FaCalculator /> Ferramenta Interativa
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading mb-4 leading-tight">
            Simulador de Potencial de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]">
              Retorno com Tráfego
            </span>
          </h2>
          <p className="text-base text-[var(--text-secondary)] font-normal">
            Calcule uma estimativa prática do volume de leads qualificados e retorno potencial para o seu nicho.
          </p>
        </AnimatedSection>

        {/* Interactive Main Box Grid */}
        <AnimatedSection delay={0.15}>
          <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-[var(--border-color)] shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Controls Column: Selectors & Sliders */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Segment Selector */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-widest text-[#7c3aed] mb-3">
                  1. Selecione o segmento da sua empresa:
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {segments.map((seg) => (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setSelectedSegment(seg)}
                      className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                        selectedSegment.id === seg.id
                          ? "bg-gradient-to-r from-[#7c3aed]/20 to-[#0ea5e9]/20 border-[#7c3aed] text-[var(--text-primary)] shadow-sm"
                          : "bg-[var(--bg-main)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]"
                      }`}
                    >
                      {seg.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Ad Spend */}
              <div className="bg-[var(--bg-main)] p-5 rounded-2xl border border-[var(--border-color)]">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                    2. Quanto você pretende investir em anúncios/mês?
                  </label>
                  <span className="text-lg font-extrabold font-heading text-[#7c3aed]">
                    {formatCurrency(adSpend)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={30000}
                  step={500}
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="w-full h-2 bg-[var(--bg-card)] rounded-lg appearance-none cursor-pointer accent-[#7c3aed]"
                />
                <div className="flex justify-between text-[10px] text-[var(--text-muted)] mt-1.5 font-semibold">
                  <span>R$ 1.000/mês</span>
                  <span>R$ 15.000/mês</span>
                  <span>R$ 30.000/mês</span>
                </div>
              </div>

              {/* Slider 2: Ticket Value */}
              <div className="bg-[var(--bg-main)] p-5 rounded-2xl border border-[var(--border-color)]">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                    3. Qual o ticket médio de venda/serviço?
                  </label>
                  <span className="text-lg font-extrabold font-heading text-[#0ea5e9]">
                    {formatCurrency(ticketValue)}
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={15000}
                  step={100}
                  value={ticketValue}
                  onChange={(e) => setTicketValue(Number(e.target.value))}
                  className="w-full h-2 bg-[var(--bg-card)] rounded-lg appearance-none cursor-pointer accent-[#0ea5e9]"
                />
                <div className="flex justify-between text-[10px] text-[var(--text-muted)] mt-1.5 font-semibold">
                  <span>R$ 200</span>
                  <span>R$ 7.500</span>
                  <span>R$ 15.000</span>
                </div>
              </div>

            </div>

            {/* Right Output Column: Live Calculated Simulation */}
            <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] relative overflow-hidden flex flex-col justify-between h-full">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#7c3aed]/20 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border-color)]">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#7c3aed]">
                    Projeção de Performance
                  </span>
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    Estimativa Conservadora
                  </span>
                </div>

                {/* Metrics Cards */}
                <div className="space-y-4 mb-6">
                  {/* Metric 1: Leads */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#7c3aed]/10 border border-[#7c3aed]/30 text-[#7c3aed] flex items-center justify-center">
                        <FaBullseye />
                      </div>
                      <div>
                        <span className="text-[11px] text-[var(--text-secondary)] font-medium block">Leads Qualificados Estimados</span>
                        <strong className="text-base text-[var(--text-primary)]">~{estimatedLeads} contatos / mês</strong>
                      </div>
                    </div>
                  </div>

                  {/* Metric 2: Clients */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-[#0ea5e9] flex items-center justify-center">
                        <FaUserCheck />
                      </div>
                      <div>
                        <span className="text-[11px] text-[var(--text-secondary)] font-medium block">Estimativa de Fechamentos</span>
                        <strong className="text-base text-[var(--text-primary)]">~{estimatedClients} novos clientes</strong>
                      </div>
                    </div>
                  </div>

                  {/* Metric 3: Total Estimated Revenue */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-[#7c3aed]/15 to-[#0ea5e9]/15 border border-[#7c3aed]/40">
                    <span className="text-[11px] text-[var(--text-secondary)] font-semibold block mb-1">
                      Potencial Bruto de Retorno
                    </span>
                    <motion.div
                      key={estimatedRevenue}
                      initial={{ scale: 0.95, opacity: 0.8 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-2xl sm:text-3xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#0ea5e9]"
                    >
                      {formatCurrency(estimatedRevenue)}
                    </motion.div>
                    <span className="text-[10px] text-emerald-400 font-bold mt-1 block">
                      Multiplicador Estimado de ROI: ~{estimatedRoi}x
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleWhatsappLead}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#7c3aed]/25 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
              >
                <FaWhatsapp size={16} />
                <span>Validar Estudo no WhatsApp</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
