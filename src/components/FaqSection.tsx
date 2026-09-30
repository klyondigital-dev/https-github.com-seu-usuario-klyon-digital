"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa6";
import AnimatedSection from "./AnimatedSection";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Para quem é indicado o trabalho da Klyon Digital?",
      answer: "Para empresas, clínicas, escritórios de advocacia, e-commerces e prestadores de serviços que buscam previsibilidade e crescimento real. Trabalhamos com uma metodologia orientada a dados, onde cada centavo investido em anúncios tem objetivo claro de conversão."
    },
    {
      question: "Em quanto tempo começamos a ver os primeiros resultados?",
      answer: "Os primeiros resultados acontecem de 5 a 30 dias, dependendo de qual serviço a pessoa pretende utilizar. Campanhas de tráfego direto no WhatsApp costumam gerar os primeiros contatos já nos primeiros dias de veiculação, enquanto serviços de SEO e posicionamento possuem um tempo de maturação gradual."
    },
    {
      question: "Qual o investimento necessário para começar a anunciar?",
      answer: "Recomendamos um investimento inicial ajustado à realidade do seu nicho, permitindo que as plataformas (Meta e Google Ads) tenham volume de dados suficiente para encontrar seu público comprador."
    },
    {
      question: "Como acompanho a performance das minhas campanhas?",
      answer: "Você acompanha tudo com transparência total através de relatórios e dashboards em tempo real, além de um canal direto no WhatsApp com nossa equipe técnica para alinhamentos rápidos."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)] relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-4xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#7c3aed] mb-2 block">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[var(--text-primary)]">
            Perguntas & Respostas
          </h2>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <AnimatedSection key={index} delay={0.1 * index}>
              <div 
                className={`glass-panel border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "border-[#7c3aed] shadow-md shadow-[#7c3aed]/15" : "border-[var(--border-color)] hover:border-[var(--text-muted)]"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className={`font-bold text-base sm:text-lg ${openIndex === index ? 'text-[#7c3aed]' : 'text-[var(--text-primary)]'}`}>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center shrink-0 ml-4"
                  >
                    <FaChevronDown className={openIndex === index ? "text-[#7c3aed]" : "text-[var(--text-muted)]"} />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-color)] mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
