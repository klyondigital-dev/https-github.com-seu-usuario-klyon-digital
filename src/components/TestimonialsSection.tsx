"use client";

import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa6";
import AnimatedSection from "./AnimatedSection";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Matheus",
      role: "Odontologia Estética",
      text: "Cara, na boa... eu já tava quase desistindo de rodar anúncio. Agência anterior só mandava povo no WhatsApp perguntando 'quanto custa o clareamento?' e sumia. A galera da Klyon pegou pra ver o nosso atendimento e mudou tudo. Começou a entrar paciente querendo fechar protocolo e alinhador, gente com dinheiro mesmo. Mês passado bateu o recorde da clínica aqui de faturamento. Valeu cada real do investimento.",
      results: "Recorde de Faturamento",
    },
    {
      name: "Dra. Vanessa M.",
      role: "Direito Empresarial & Trabalhista",
      text: "O meu maior cagaço com marketing sempre foi a OAB encher o saco, porque advogado não pode fazer palhaçada na internet. Quando sentei pra conversar com o pessoal da Klyon, vi que eles entendiam do assunto. Não inventaram moda, ajustaram a nossa campanha no Google e hoje o telefone do escritório toca com empresário de verdade precisando de assessoria. Não preciso mais ficar correndo atrás de cliente, o lead já chega pronto pra reunião.",
      results: "Leads Qualificados B2B",
    },
    {
      name: "Dr. Roberto M.",
      role: "Direito Previdenciário & Cível",
      text: "Minha secretária não aguentava mais atender gente do tráfego que só queria tirar dúvida de graça e não fechava contrato. A Klyon colocou um filtro na página que mudou o jogo. Agora só chega no meu WhatsApp quem realmente tem causa boa e capacidade de pagar os honorários. Hoje em dia a gente fecha pelo menos 4 a 5 contratos novos por semana só do tráfego. Parceria forte!",
      results: "4 a 5 Contratos / Semana",
    },
    {
      name: "Dra. Juliana",
      role: "Dermatologia & Clínica Médica",
      text: "Minha rotina no consultório é uma loucura, não tenho tempo nenhum de ficar gravando vídeo todo dia pra rede social. Pedi pro pessoal da Klyon dar um jeito de lotar minha agenda de consulta particular sem eu ter que virar 'blogueira'. Em menos de 20 dias a recepção já tava me avisando que não tinha mais horário pra esse mês. O suporte dos caras também é diferenciado, respondem rápido demais no grupo.",
      results: "Agenda Lotada em 20 Dias",
    },
  ];

  return (
    <section className="py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Header Title */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#1e6dff] mb-2 block">
            Depoimentos Reais & Casos Práticos
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading">
            O Que Dizem Quem Já{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">
              Trabalha Conosco
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-2">
            Histórias reais de médicos, advogados e dentistas que transformaram seu fluxo de clientes.
          </p>
        </AnimatedSection>

        {/* 4 Testimonials Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <AnimatedSection key={index} delay={0.1 * index}>
              <div className="glass-panel p-8 rounded-3xl border border-[var(--border-color)] relative h-full flex flex-col justify-between hover:border-[#1e6dff]/50 transition-all duration-300 group hover:-translate-y-1">
                <FaQuoteLeft className="text-[#1e6dff]/15 text-5xl absolute top-6 right-6 z-0 group-hover:scale-110 group-hover:text-[#1e6dff]/30 transition-all duration-300" />

                <div>
                  {/* Star rating */}
                  <div className="flex gap-1 text-amber-400 mb-5 relative z-10">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={15} />
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-sm text-[var(--text-primary)] font-normal leading-relaxed mb-8 relative z-10 italic">
                    &quot;{item.text}&quot;
                  </p>
                </div>

                {/* Author Info & Badge */}
                <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-5 relative z-10 mt-auto">
                  <div>
                    <h3 className="font-extrabold text-sm text-[var(--text-primary)]">{item.name}</h3>
                    <p className="text-xs text-[#1e6dff] font-medium">{item.role}</p>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#1e6dff]/10 border border-[#1e6dff]/30 text-[#19c6ff]">
                    {item.results}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
}
