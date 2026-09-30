"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import A3Navbar from "@/components/A3Navbar";
import A3Footer from "@/components/A3Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

// Custom Logo representing the brand's tooth logo
const LogoA3 = () => (
  <img
    src="/tooth-logo.png"
    alt="Logo Clínica A3"
    className="w-7 h-7 object-contain shrink-0 mix-blend-multiply"
  />
);

// Custom Thin Line SVG Icons - colored Pine Green for the new brand identity
const IconSmile = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0A5C4A]">
    <path d="M3 10c2.5 3 6.5 5 9 5s6.5-2 9-5" />
    <path d="M12 2v3" />
    <path d="M12 19v3" />
    <path d="M2 12h3" />
    <path d="M19 12h3" />
    <circle cx="12" cy="12" r="10" strokeDasharray="3 3" />
  </svg>
);

const IconImplant = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0A5C4A]">
    <path d="M12 2v6" />
    <path d="M8 8h8" />
    <path d="M10 8v8a2 2 0 0 0 4 0V8" />
    <path d="M12 16v6" />
    <path d="M10 22h4" />
    <path d="M7 5h10" />
  </svg>
);

const IconAligner = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0A5C4A]">
    <path d="M4 6c0 8.5 5 14 8 14s8-5.5 8-14" />
    <path d="M7 6c0 6 3.5 10 5 10s5-4 5-10" />
    <path d="M12 3v3" />
    <path d="M5 8c2.5-1.5 4.5-2 7-2s4.5.5 7 2" />
  </svg>
);

const IconFacial = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0A5C4A]">
    <path d="M12 22a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    <path d="M12 6v6l4 2" />
    <path d="M12 14c-1.5 0-3-.5-4-1.5" />
    <path d="M16 12.5c-1 1-2.5 1.5-4 1.5" />
  </svg>
);

const IconShield = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-[#0A5C4A]">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="M12 5l7 7-7 7" />
  </svg>
);

export default function A3OdontoPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const treatments = [
    {
      icon: <IconSmile />,
      title: "Lentes de Contato de Porcelana",
      description: "Laminados cerâmicos ultrafinos que corrigem cor, formato e pequenos espaçamentos de forma definitiva. Preservamos ao máximo a estrutura natural dos seus dentes.",
      details: ["Planejamento Digital 3D", "Laminados importados de alta durabilidade", "Resultado natural com polimento de alto brilho"]
    },
    {
      icon: <IconImplant />,
      title: "Implantes & Carga Imediata",
      description: "Reabilitação oral avançada com implantes guiados por computador. A cirurgia guiada 3D permite menor invasividade, sem pontos cirúrgicos tradicionais na maioria dos casos.",
      details: ["Cirurgia Guiada sem cortes desnecessários", "Opção de Carga Imediata", "Materiais biocompatíveis premium"]
    },
    {
      icon: <IconAligner />,
      title: "Alinhadores Invisíveis",
      description: "Tratamento ortodôntico moderno com placas transparentes customizadas em impressora 3D. Alinhe seus dentes com total discrição, previsibilidade de tempo e sem restrições alimentares.",
      details: ["Removíveis para alimentação e higienização", "Planejamento 100% digital previsível", "Estética impecável durante o tratamento"]
    },
    {
      icon: <IconFacial />,
      title: "Harmonização Orofacial Estética",
      description: "Conjunto de procedimentos estéticos combinados para equilibrar as proporções faciais e valorizar a moldura do seu novo sorriso de forma harmônica.",
      details: ["Preenchimento labial refinado", "Bioestimuladores de colágeno", "Foco em resultados elegantes"]
    }
  ];

  const faqs = [
    {
      q: "O tratamento com lentes de contato dental desgasta muito os dentes?",
      a: "Não. A odontologia estética moderna é minimamente invasiva. Com as lentes de contato ultrafinas, o desgaste é milimétrico e, em alguns casos, pode ser zero. Todo o planejamento é feito em 3D antes de qualquer procedimento para garantir total segurança."
    },
    {
      q: "Como funciona a cirurgia de implantes guiada por computador?",
      a: "Realizamos uma tomografia computadorizada e um escaneamento 3D da boca do paciente. Com esses dados, planejamos a posição exata do implante no software. Criamos um guia cirúrgico físico em impressora 3D, permitindo que a instalação do implante seja feita sem cortes extensos na gengiva, reduzindo o inchaço e a dor pós-operatória drasticamente."
    },
    {
      q: "Quanto tempo dura o tratamento com alinhadores invisíveis?",
      a: "Depende da complexidade de cada caso, mas devido ao planejamento digital altamente preciso, muitos casos são solucionados entre 6 a 12 meses. Cada alinhador é usado por cerca de 7 a 10 dias antes de ser trocado pelo próximo da sequência."
    },
    {
      q: "Quais as formas de agendamento e formas de pagamento da Clínica A3?",
      a: "O agendamento inicial é feito de forma rápida pelo WhatsApp com nossa concierge. Oferecemos opções facilitadas de parcelamento em cartões de crédito, financiamentos específicos para saúde e condições exclusivas para planejamentos estéticos completos à vista."
    }
  ];

  const whatsappUrl = "https://wa.me/5538998408398";

  return (
    <div className={`${cormorant.variable} ${jakarta.variable} font-sans bg-[#FAF9F6] text-[#1E293B] min-h-[100dvh] overflow-x-hidden selection:bg-[#0A5C4A]/25 selection:text-[#0A5C4A] relative`}>
      <A3Navbar />

      {/* Floating Slow Motion Background Blobs to make design "Alive" */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -60, 30, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[15%] left-[5%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(10,92,74,0.035)_0%,transparent_65%)] filter blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 60, -40, 0],
            scale: [1, 0.9, 1.05, 1]
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[25%] right-[5%] w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.025)_0%,transparent_65%)] filter blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -50, 50, 0]
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[50%] left-[35%] w-[350px] h-[350px] rounded-full bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.02)_0%,transparent_60%)] filter blur-2xl"
        />
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center pt-28 md:pt-36 pb-16 px-6 md:px-12 z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Copy Deck Block */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#0A5C4A]/25 bg-[#0A5C4A]/5 shadow-[0_2px_10px_rgba(10,92,74,0.02)]"
            >
              <IconShield />
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#0A5C4A] font-bold">
                Clínica A3 • Montes Claros
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] }}
              className="font-serif text-5xl md:text-7xl font-light leading-[1.1] tracking-wide text-[#0F172A]"
            >
              A harmonia perfeita entre <br />
              <span className="italic text-[#0A5C4A] font-normal">Ciência, Saúde</span> <br />
              e a Estética do seu Sorriso.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="text-[#475569] font-light text-base md:text-lg max-w-xl leading-relaxed font-sans"
            >
              Sob a direção técnica do <strong className="text-[#0F172A] font-semibold">Dr. Paulo Egídio Oliveira (CRO-MG 42.784)</strong>, a Clínica A3 Odonto e Estética une tecnologia digital e atendimento humanizado para entregar tratamentos altamente seguros e previsíveis.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 font-sans text-xs uppercase tracking-[0.15em] text-white font-bold bg-[#0A5C4A] rounded-full overflow-hidden hover:bg-[#0E755E] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_25px_rgba(10,92,74,0.25)]"
              >
                <span>Agendar Avaliação</span>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:translate-x-1">
                  <IconArrowRight />
                </div>
              </a>
              <a
                href="#tratamentos"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-[#0A5C4A]/25 hover:bg-[#0A5C4A]/5 text-xs uppercase tracking-[0.15em] font-bold text-[#0A5C4A] transition-colors duration-300"
              >
                Conhecer Tratamentos
              </a>
            </motion.div>
          </div>

          {/* Dr. Paulo Egídio Photo - Hero Visual Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Double-Bezel Frame */}
            <div className="w-full max-w-[400px] p-2 rounded-[2.5rem] bg-[#EBF3F0] border border-[#0A5C4A]/10 shadow-[0_12px_45px_rgba(10,92,74,0.04)] group overflow-hidden hover:shadow-[0_12px_50px_rgba(10,92,74,0.08)] transition-all duration-500">
              <div className="bg-white border border-[#0A5C4A]/15 rounded-[calc(2.5rem-0.5rem)] overflow-hidden relative aspect-[3/4]">
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-[#0A5C4A] bg-white/90 px-2.5 py-1 rounded shadow-sm font-semibold">
                  <LogoA3 />
                  <span>Clínica A3</span>
                </div>
                
                {/* Photo of Dr. Paulo Egídio */}
                <img
                  src="/dr-paulo.jpg"
                  alt="Dr. Paulo Egídio Oliveira"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />

                <div className="absolute bottom-4 right-4 left-4 z-10 font-sans text-center text-[10px] text-[#0A5C4A] bg-white/95 px-3 py-2 rounded-xl border border-[#0A5C4A]/10 shadow-sm font-bold tracking-wide">
                  DR. PAULO EGÍDIO OLIVEIRA • CRO-MG 42.784
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INFINITE HORIZONTAL MARQUEE/TICKER FOR A "LIVE" FEEL */}
      <div className="relative w-full py-6 bg-[#EBF3F0]/60 border-y border-[#0A5C4A]/10 overflow-hidden z-20 shadow-[inset_0_1px_3px_rgba(10,92,74,0.02)]">
        <div className="flex whitespace-nowrap min-w-full">
          <motion.div
            animate={{ x: [0, "-50%"] }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity
            }}
            className="flex gap-16 text-xs md:text-sm font-sans font-bold uppercase tracking-[0.25em] text-[#0A5C4A]/80 pr-16"
          >
            <span>Tecnologia Guiada 3D</span>
            <span>•</span>
            <span>Estética de Alta Fidelidade</span>
            <span>•</span>
            <span>Sorrisos Naturais</span>
            <span>•</span>
            <span>Biossegurança Avançada</span>
            <span>•</span>
            <span>Atendimento Exclusivo</span>
            <span>•</span>
            <span>Dr. Paulo Egídio Oliveira</span>
            <span>•</span>
            
            {/* Duplicate for infinite loop */}
            <span>Tecnologia Guiada 3D</span>
            <span>•</span>
            <span>Estética de Alta Fidelidade</span>
            <span>•</span>
            <span>Sorrisos Naturais</span>
            <span>•</span>
            <span>Biossegurança Avançada</span>
            <span>•</span>
            <span>Atendimento Exclusivo</span>
            <span>•</span>
            <span>Dr. Paulo Egídio Oliveira</span>
            <span>•</span>
          </motion.div>
        </div>
      </div>

      {/* TREATMENTS BENTO GRID SECTION */}
      <section id="tratamentos" className="py-28 px-6 md:px-12 bg-white border-b border-[#0A5C4A]/10 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center space-y-4 max-w-2xl mx-auto">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#0A5C4A] font-bold">
              Especialidades Clínicas
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#0F172A] leading-tight">
              Procedimentos de <span className="italic text-[#0A5C4A]">Alta Precisão</span> para Reabilitação e Harmonia Oral.
            </h2>
            <p className="text-[#475569] text-sm font-sans font-light">
              Utilizamos fluxos digitais e materiais de alto padrão biocompatível, integrando escaneamento tridimensional e planejamento estético individual.
            </p>
          </div>

          {/* Asymmetrical Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {treatments.map((t, idx) => {
              // Alternate grid layout spans to create an Asymmetrical Bento Look
              const colSpan = idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";

              return (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`${colSpan} group`}
                >
                  {/* Double-Bezel Architecture */}
                  <div className="p-1 rounded-[2rem] bg-[#FAF9F6] border border-[#0A5C4A]/10 group-hover:border-[#0A5C4A]/25 transition-all duration-500 h-full shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
                    <div className="bg-white border border-[#0A5C4A]/10 rounded-[calc(2rem-0.25rem)] p-8 md:p-10 flex flex-col justify-between h-full relative overflow-hidden">
                      <div className="space-y-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#0A5C4A]/5 border border-[#0A5C4A]/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          {t.icon}
                        </div>
                        <h3 className="font-serif text-2xl md:text-3xl font-light text-[#0F172A] group-hover:text-[#0A5C4A] transition-colors duration-300">
                          {t.title}
                        </h3>
                        <p className="text-[#475569] font-sans text-sm leading-relaxed font-light">
                          {t.description}
                        </p>
                      </div>

                      <div className="mt-8 pt-6 border-t border-[#0A5C4A]/5 space-y-3">
                        {t.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-xs font-sans text-[#0A5C4A]/80 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0A5C4A]" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEW MOTIVATIONAL SECTION: "O Sorriso que Transforma" */}
      <section className="py-28 px-6 md:px-12 bg-[#FAF9F6] relative z-20 border-b border-[#0A5C4A]/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Natural Patient Smile Photo (Left Column) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            {/* Double-Bezel Frame */}
            <div className="w-full max-w-[380px] p-2 rounded-[2.5rem] bg-[#EBF3F0] border border-[#0A5C4A]/10 shadow-[0_10px_35px_rgba(10,92,74,0.03)] group overflow-hidden">
              <div className="bg-white border border-[#0A5C4A]/15 rounded-[calc(2.5rem-0.5rem)] overflow-hidden relative aspect-[9/16]">
                <img
                  src="/patient-smile.jpg"
                  alt="Sorriso natural e saudável de paciente - Clínica A3"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 right-4 left-4 z-10 text-[9px] font-mono tracking-widest text-white text-center bg-[#0A5C4A]/90 px-3 py-1.5 rounded border border-[#0A5C4A]/10">
                  ESTÉTICA INTEGRADA E NATURAL
                </div>
              </div>
            </div>
          </motion.div>

          {/* Motivational Copy Deck (Right Column) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#0A5C4A] font-bold block">
              A Importância do seu Sorriso
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#0F172A] leading-tight">
              O seu sorriso é o seu <br />
              <span className="italic text-[#0A5C4A] font-normal">cartão de visitas mais valioso</span>.
            </h2>
            
            <div className="h-[1px] w-16 bg-[#0A5C4A]/30" />

            <div className="space-y-6 font-sans text-[#475569] text-base leading-relaxed font-light">
              <p>
                O sorriso é a expressão mais pura de quem somos. Ele expressa sua saúde, sua autoconfiança e abre portas que palavras muitas vezes não conseguem. Cuidar dele vai muito além da pura estética — é um compromisso obrigatório com sua autoestima e bem-estar.
              </p>
              <p>
                Dentes saudáveis e harmoniosos transformam a maneira como você se apresenta e se relaciona com o mundo. Mas essa transformação exige o cuidado de um profissional de excelência que valorize a naturalidade e entregue alta qualidade técnica.
              </p>
              <p className="font-medium text-[#0A5C4A]">
                Na Clínica A3, cada sorriso é planejado de forma artesanal e executado com precisão milimétrica pelo Dr. Paulo Egídio Oliveira, respeitando as proporções únicas do seu rosto.
              </p>
            </div>

            <div className="pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-white font-bold bg-[#0A5C4A] rounded-full hover:bg-[#0E755E] transition-colors duration-300 shadow-[0_4px_15px_rgba(10,92,74,0.2)]"
              >
                <span>Garantir Sorriso Saudável</span>
                <span className="text-sm">↗</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* DR. PAULO EGÍDIO BIOGRAPHY SECTION */}
      <section id="sobre-medico" className="py-28 px-6 md:px-12 bg-white relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text content (Editorial Column) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#0A5C4A] font-bold block">
              Corpo Clínico
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#0F172A] leading-tight">
              Dr. Paulo Egídio Oliveira <br />
              <span className="italic text-[#0A5C4A] font-normal text-3xl md:text-4xl">
                Dedicação Técnica e Percepção Artística
              </span>
            </h2>
            
            <div className="h-[1px] w-12 bg-[#0A5C4A]" />

            <div className="space-y-4 font-sans text-[#475569] text-sm leading-relaxed font-light">
              <p>
                A reabilitação estética e funcional do sorriso exige mais do que equipamentos de última geração. Exige sensibilidade para ler as expressões faciais do paciente, entender seus anseios e aplicar conhecimentos profundos de engenharia biomecânica.
              </p>
              <p>
                Inscrito sob o <strong>CRO-MG 42.784</strong>, o Dr. Paulo Egídio Oliveira tem consolidado sua carreira focando no desenvolvimento de protocolos clínicos que minimizam o desconforto cirúrgico, aceleram a cicatrização e entregam resultados estéticos hiper-realistas.
              </p>
              <p>
                Na Clínica A3, cada sorriso é planejado individualmente em softwares de última geração antes da execução laboratorial. O objetivo nunca é o dente puramente simétrico e artificial, mas sim a recriação das nuances naturais de translucidez, textura e harmonia com o rosto do paciente.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-6 items-center">
              <div className="space-y-1">
                <span className="text-2xl font-serif text-[#0A5C4A] block">100%</span>
                <span className="text-[10px] uppercase tracking-widest text-[#475569]/70 font-semibold">Materiais Certificados</span>
              </div>
              <div className="h-8 w-[1px] bg-[#0A5C4A]/10" />
              <div className="space-y-1">
                <span className="text-2xl font-serif text-[#0A5C4A] block">Norte de MG</span>
                <span className="text-[10px] uppercase tracking-widest text-[#475569]/70 font-semibold">Referência Regional</span>
              </div>
              <div className="h-8 w-[1px] bg-[#0A5C4A]/10" />
              <div className="space-y-1">
                <span className="text-2xl font-serif text-[#0A5C4A] block">3D</span>
                <span className="text-[10px] uppercase tracking-widest text-[#475569]/70 font-semibold">Fluxo Total Digital</span>
              </div>
            </div>
          </div>

          {/* Luxury Frame Mockup representing Dr. Paulo or Clinic Art */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[380px] p-1.5 rounded-[2rem] bg-[#EBF3F0] border border-[#0A5C4A]/10 shadow-[0_12px_35px_rgba(10,92,74,0.03)]">
              <div className="bg-white border border-[#0A5C4A]/10 rounded-[calc(2rem-0.375rem)] p-8 text-center space-y-6 relative overflow-hidden">
                {/* Visual geometric accent inside the box */}
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full border border-[#0A5C4A]/5 pointer-events-none" />

                <div className="w-20 h-20 rounded-full border border-[#0A5C4A]/20 mx-auto flex items-center justify-center bg-[#0A5C4A]/5">
                  <span className="font-serif text-3xl font-light text-[#0A5C4A]">PE</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-light text-[#0F172A]">Paulo Egídio Oliveira</h3>
                  <p className="text-xs uppercase tracking-widest text-[#0A5C4A] font-bold font-sans">CRO-MG 42.784</p>
                </div>
                <p className="text-[#475569] text-xs font-sans font-light leading-relaxed">
                  "O verdadeiro luxo na odontologia está no atendimento minucioso e na invisibilidade da nossa intervenção. O sorriso bonito é aquele que parece pertencer a você desde sempre."
                </p>
                <div className="pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#0F172A] hover:text-[#0A5C4A] transition-colors font-bold"
                  >
                    <span>Falar com o Dr. Paulo</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* REGIONAL / EXPERIENCE SECTION */}
      <section id="clinica" className="py-28 px-6 md:px-12 bg-[#FAF9F6] border-t border-[#0A5C4A]/10 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side detail layout */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#0A5C4A] font-bold block">
                Localização & Conforto
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-[#0F172A] leading-tight">
                Privacidade e Tecnologia no <span className="italic text-[#0A5C4A]">Major Prates</span>.
              </h2>
              <p className="text-[#475569] font-sans text-sm leading-relaxed font-light">
                A Clínica A3 Odonto e Estética está estrategicamente localizada na <strong>Avenida Castelar Prates, 341 (Letra B)</strong>, no tradicional bairro Major Prates em Montes Claros. 
              </p>
              <p className="text-[#475569] font-sans text-sm leading-relaxed font-light">
                Nosso espaço foi arquitetado para oferecer um atendimento silencioso, privativo e confortável. Dispomos de consultórios com equipamentos de isolamento acústico e ergonomia superior, além de facilidade de estacionamento.
              </p>
              <div className="pt-2">
                <a
                  href="https://maps.app.goo.gl/tHpxwBih2M6tXG5p9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#0A5C4A] hover:text-[#0E755E] transition-colors font-bold"
                >
                  <span>Como chegar via Waze / Maps</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">↗</span>
                </a>
              </div>
            </div>

            {/* Right side bento box for experience attributes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-1 rounded-[1.75rem] bg-white border border-[#0A5C4A]/10 h-full">
                <div className="bg-[#FAF9F6] border border-[#0A5C4A]/5 rounded-[calc(1.75rem-0.25rem)] p-6 space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#0A5C4A] font-bold">Tecnologia</span>
                  <h4 className="font-serif text-xl text-[#0F172A]">Escaneamento Intraoral 3D</h4>
                  <p className="text-xs text-[#475569]/80 leading-relaxed font-light">
                    Substituímos as massas de moldagem tradicionais por escâneres ópticos tridimensionais, garantindo mais conforto e fidelidade microscópica aos dentes.
                  </p>
                </div>
              </div>

              <div className="p-1 rounded-[1.75rem] bg-white border border-[#0A5C4A]/10 h-full">
                <div className="bg-[#FAF9F6] border border-[#0A5C4A]/5 rounded-[calc(1.75rem-0.25rem)] p-6 space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#0A5C4A] font-bold">Arquitetura</span>
                  <h4 className="font-serif text-xl text-[#0F172A]">Espaço Biosseguro Premium</h4>
                  <p className="text-xs text-[#475569]/80 leading-relaxed font-light">
                    Protocolos rígidos de esterilização e purificação de ar em todo o ambiente cirúrgico, proporcionando segurança absoluta aos nossos pacientes.
                  </p>
                </div>
              </div>

              <div className="p-1 rounded-[1.75rem] bg-white border border-[#0A5C4A]/10 h-full">
                <div className="bg-[#FAF9F6] border border-[#0A5C4A]/5 rounded-[calc(1.75rem-0.25rem)] p-6 space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#0A5C4A] font-bold">Geográfico</span>
                  <h4 className="font-serif text-xl text-[#0F172A]">Atendimento Montes Claros</h4>
                  <p className="text-xs text-[#475569]/80 leading-relaxed font-light">
                    Localização privilegiada de fácil acesso para quem reside em Montes Claros ou se desloca de outras cidades do Norte de Minas.
                  </p>
                </div>
              </div>

              <div className="p-1 rounded-[1.75rem] bg-white border border-[#0A5C4A]/10 h-full">
                <div className="bg-[#FAF9F6] border border-[#0A5C4A]/5 rounded-[calc(1.75rem-0.25rem)] p-6 space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#0A5C4A] font-bold">Exclusividade</span>
                  <h4 className="font-serif text-xl text-[#0F172A]">Consultas com Hora Marcada</h4>
                  <p className="text-xs text-[#475569]/80 leading-relaxed font-light">
                    Nossa agenda é desenhada com intervalos generosos. Respeitamos seu tempo e asseguramos que o Dr. Paulo atenda você com foco exclusivo, sem pressa.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ACCORDION FAQ SECTION */}
      <section id="faq" className="py-28 px-6 md:px-12 bg-[#FAF9F6] relative z-20 border-t border-[#0A5C4A]/10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center space-y-4">
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#0A5C4A] font-bold block">
              Dúvidas Frequentes
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-[#0F172A]">
              Esclarecimentos sobre os Tratamentos
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isActive = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="p-1 rounded-[1.5rem] bg-white border border-[#0A5C4A]/10 hover:border-[#0A5C4A]/30 transition-all duration-300 shadow-[0_4px_25px_rgba(10,92,74,0.01)]"
                >
                  <div className="bg-white border border-[#0A5C4A]/5 rounded-[calc(1.5rem-0.25rem)] overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(isActive ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                    >
                      <span className="font-serif text-lg md:text-xl text-[#0F172A] font-medium hover:text-[#0A5C4A] transition-colors">
                        {faq.q}
                      </span>
                      <span className={`text-[#0A5C4A] text-sm transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}>
                        ▼
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{ height: isActive ? "auto" : 0 }}
                      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-[#475569] text-sm leading-relaxed border-t border-[#0A5C4A]/5 font-sans font-light">
                        {faq.a}
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL HIGH-CONVERSION CTA SECTION */}
      <section className="py-32 relative overflow-hidden bg-[#E6F2ED] border-t border-[#0A5C4A]/15 z-20 text-center">
        {/* Glowing green aura */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A5C4A]/5 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-10">
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#0A5C4A] font-bold block">
            Vagas Limitadas para Novos Planejamentos Estéticos
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-light text-[#0F172A] leading-tight">
            Pronto para redefinir a <br />
            <span className="italic text-[#0A5C4A] font-normal">estética e a saúde</span> do seu sorriso?
          </h2>
          <p className="text-[#475569] font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
            Nossos planejamentos estéticos e cirúrgicos seguem critérios de biologia integrada. Devido à nossa dedicação artesanal a cada caso, o Dr. Paulo Egídio atende a um número limitado de novas reabilitações completas por mês.
          </p>

          <div className="pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 font-sans text-xs uppercase tracking-[0.2em] text-white font-bold bg-[#0A5C4A] rounded-full overflow-hidden hover:bg-[#0E755E] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_30px_rgba(10,92,74,0.25)]"
            >
              <span>Falar Conosco no WhatsApp</span>
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:translate-x-1">
                <IconArrowRight />
              </div>
            </a>
          </div>

          <div className="text-[10px] font-sans text-[#475569]/65 uppercase tracking-widest pt-2">
            Avenida Castelar Prates, 341, Montes Claros - MG
          </div>
        </div>
      </section>

      <A3Footer />
    </div>
  );
}
