"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  FaRocket,
  FaCheck,
  FaArrowRight,
  FaWhatsapp,
  FaEnvelope,
  FaUser,
  FaBuilding,
  FaShield,
  FaClock,
} from "react-icons/fa6";

export default function ContactSection() {
  const [goal, setGoal] = useState<string>("Escalar Vendas de Tráfego Pago");
  const [budget, setBudget] = useState<string>("R$ 5.000 a R$ 15.000 / mês");
  const [name, setName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [whatsapp, setWhatsapp] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const goalsList = [
    "Escalar Vendas de Tráfego Pago",
    "Gerar Leads B2B Qualificados",
    "Criar Site / Landing Page de Alta Conversão",
    "Automação & Atendimento no WhatsApp",
  ];

  const budgetsList = [
    "Até R$ 5.000 / mês",
    "R$ 5.000 a R$ 15.000 / mês",
    "R$ 15.000 a R$ 50.000 / mês",
    "Acima de R$ 50.000 / mês",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !whatsapp) return;

    setSubmitted(true);

    const message = encodeURIComponent(
      `*Solicitação de Diagnóstico Gratuito - Klyon Digital*\n\n` +
        `👤 *Nome:* ${name}\n` +
        `🏢 *Empresa:* ${company || "Não informado"}\n` +
        `📱 *WhatsApp:* ${whatsapp}\n` +
        `✉️ *E-mail:* ${email || "Não informado"}\n` +
        `🎯 *Objetivo:* ${goal}\n` +
        `💰 *Investimento Pretendido:* ${budget}\n\n` +
        `Gostaria de agendar a reunião estratégica de diagnóstico.`
    );

    setTimeout(() => {
      window.open(`https://wa.me/5538991568703?text=${message}`, "_blank");
    }, 1500);
  };

  return (
    <section id="contato" className="py-24 bg-[var(--bg-main)] border-t border-[var(--border-color)] relative">
      {/* Background Lights (Purple & Blue) */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1e6dff]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Offer details & Value Proposition */}
          <div className="lg:col-span-5 text-left">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e6dff]/10 border border-[#1e6dff]/30 text-[#19c6ff] text-xs font-extrabold uppercase tracking-widest mb-4">
                <FaRocket /> Diagnóstico 100% Gratuito
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold font-heading mb-6 leading-tight">
                Pronto Para Escalar Suas{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">
                  Vendas no Digital?
                </span>
              </h2>

              <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-8">
                Preencha o formulário ao lado. Nossa equipe técnica analisará o seu segmento e apresentará um plano de ação estratégico em uma reunião de diagnóstico de 30 minutos.
              </p>

              {/* What happens next box */}
              <div className="glass-panel p-6 rounded-2xl border border-[var(--border-color)] space-y-4 mb-8">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#1e6dff]">
                  O que está incluso no seu diagnóstico gratuito:
                </h3>

                <div className="space-y-3 text-xs text-[var(--text-primary)]">
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheck />
                    </span>
                    <div>
                      <strong className="block text-[var(--text-primary)]">Análise da Estrutura Atual:</strong>
                      <span className="text-[var(--text-secondary)]">Identificação dos principais pontos de melhoria no seu funil.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheck />
                    </span>
                    <div>
                      <strong className="block text-[var(--text-primary)]">Plano de Tráfego Pago:</strong>
                      <span className="text-[var(--text-secondary)]">Recomendações claras para campanhas no Meta e Google.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheck />
                    </span>
                    <div>
                      <strong className="block text-[var(--text-primary)]">Direcionamento Prático:</strong>
                      <span className="text-[var(--text-secondary)]">Passos estruturados para acelerar novos contatos.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security badge */}
              <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] font-medium">
                <div className="flex items-center gap-1.5 text-emerald-500 font-bold">
                  <FaShield size={16} /> <span>Dados Sigilosos</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <FaClock size={14} className="text-[#1e6dff]" /> <span>Atendimento Rápido</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Interactive Conversational Form */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.2}>
              <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-[var(--border-color)] shadow-2xl relative overflow-hidden">
                
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto text-3xl animate-bounce">
                      <FaCheck />
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[var(--text-primary)]">
                      Solicitação Enviada com Sucesso!
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                      Redirecionando você diretamente para o WhatsApp do nosso especialista estratégico...
                    </p>

                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1e6dff] bg-[#1e6dff]/10 px-4 py-2 rounded-full border border-[#1e6dff]/30">
                      <FaWhatsapp size={18} /> Redirecionando em instantes...
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Step 1: Select Main Goal */}
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-widest text-[#1e6dff] mb-3">
                        1. Qual é o objetivo principal da sua empresa?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {goalsList.map((g, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setGoal(g)}
                            className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                              goal === g
                                ? "bg-gradient-to-r from-[#1e6dff]/15 to-[#19c6ff]/15 border-[#1e6dff] text-[var(--text-primary)] shadow-sm"
                                : "bg-[var(--bg-main)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]"
                            }`}
                          >
                            <span className="flex items-center justify-between">
                              <span>{g}</span>
                              {goal === g && <FaCheck className="text-[#1e6dff]" />}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 2: Select Budget Range */}
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-widest text-[#1e6dff] mb-3">
                        2. Quanto pretende investir mensalmente em anúncios?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {budgetsList.map((b, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setBudget(b)}
                            className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all ${
                              budget === b
                                ? "bg-gradient-to-r from-[#1e6dff]/15 to-[#19c6ff]/15 border-[#1e6dff] text-[var(--text-primary)] shadow-sm"
                                : "bg-[var(--bg-main)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]"
                            }`}
                          >
                            <span className="flex items-center justify-between">
                              <span>{b}</span>
                              {budget === b && <FaCheck className="text-[#1e6dff]" />}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 3: Contact Details */}
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-widest text-[#1e6dff] mb-3">
                        3. Seus dados de contato profissional:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="relative">
                            <FaUser className="absolute left-3.5 top-3.5 text-[var(--text-muted)] text-sm" />
                            <input
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Seu Nome Completo *"
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#1e6dff] transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="relative">
                            <FaBuilding className="absolute left-3.5 top-3.5 text-[var(--text-muted)] text-sm" />
                            <input
                              type="text"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              placeholder="Nome da sua Empresa"
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#1e6dff] transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="relative">
                            <FaWhatsapp className="absolute left-3.5 top-3.5 text-[var(--text-muted)] text-sm" />
                            <input
                              type="tel"
                              required
                              value={whatsapp}
                              onChange={(e) => setWhatsapp(e.target.value)}
                              placeholder="WhatsApp com DDD *"
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#1e6dff] transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="relative">
                            <FaEnvelope className="absolute left-3.5 top-3.5 text-[var(--text-muted)] text-sm" />
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="E-mail Profissional"
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#1e6dff] transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-[#1e6dff] to-[#19c6ff] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#1e6dff]/30 hover:shadow-xl hover:shadow-[#1e6dff]/45 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 group"
                    >
                      <FaRocket className="group-hover:rotate-12 transition-transform" />
                      <span>Agendar Diagnóstico Gratuito Agora</span>
                      <FaArrowRight className="group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </form>
                )}

              </div>
            </AnimatedSection>
          </div>

        </div>

      </div>
    </section>
  );
}
