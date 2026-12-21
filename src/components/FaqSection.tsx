"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
    },
    {
      question: "A Klyon Digital cria sites e landing pages?",
      answer: "Sim. Criamos sites institucionais e landing pages rápidos, responsivos e otimizados para o Google, com botão de WhatsApp e rastreamento de conversões instalado."
    },
    {
      question: "Vocês atendem empresas fora de Montes Claros?",
      answer: "Sim. A Klyon Digital é de Montes Claros (MG), atende presencialmente o Norte de Minas e trabalha de forma 100% online com empresas de todo o Brasil."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)] relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-4xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#1e6dff] mb-2 block">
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
                  openIndex === index ? "border-[#1e6dff] shadow-md shadow-[#1e6dff]/15" : "border-[var(--border-color)] hover:border-[var(--text-muted)]"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openIndex === index}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className={`font-bold text-base sm:text-lg ${openIndex === index ? 'text-[#1e6dff]' : 'text-[var(--text-primary)]'}`}>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-[var(--bg-main)] border border-[var(--border-color)] flex items-center justify-center shrink-0 ml-4"
                  >
                    <FaChevronDown className={openIndex === index ? "text-[#1e6dff]" : "text-[var(--text-muted)]"} />
                  </motion.div>
                </button>
                
                {/* Resposta sempre no HTML (o Google lê mesmo fechada); só a altura anima */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-2 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-color)] mt-2">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
