import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaCircleCheck } from "react-icons/fa6";

export default function PortfolioPage() {
  const whatsappUrl1 = "https://wa.me/5538991568703";
  const whatsappUrl2 = "https://wa.me/5538997368504";

  const cases = [
    {
      title: "A3 Odonto Estética",
      category: "Web & Tráfego Local",
      desc: "Redesenho completo da plataforma de agendamento de consultas e campanhas integradas de tráfego local no Google Ads e Meta Ads com foco em procedimentos de alto valor.",
      image: "/perfect-smile.png",
      metrics: ["+315% Conversão", "Agenda Lotada", "CAC 40% menor"],
      link: "/a3-odonto-estetica",
      external: false
    },
    {
      title: "Sorridente Lab",
      category: "Sistemas & Automação",
      desc: "Desenvolvimento de robôs integrados de WhatsApp e pipelines de CRM sob medida para triagem automática de novos pacientes e acompanhamento pós-consulta.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      metrics: ["Atendimento 24/7", "+45% Produtividade", "Rastreabilidade total"],
      link: whatsappUrl2,
      external: true
    },
    {
      title: "E-commerce Premium",
      category: "Tráfego Pago & ROI",
      desc: "Estratégia de aquisição baseada em dados e inteligência de anúncios direcionados no Instagram e Google Ads para loja virtual premium de moda e acessórios.",
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&w=800&q=80",
      metrics: ["3.4x de ROAS Médio", "Faturamento Triplicado", "Público Alta Renda"],
      link: whatsappUrl1,
      external: true
    },
    {
      title: "Dashboard de Performance",
      category: "Sistemas & Dados",
      desc: "Criação de dashboards personalizados em tempo real para rastreabilidade de investimento, visualização de conversões e controle absoluto de CAC.",
      image: "/images/crm_klyon.png",
      metrics: ["CAC em tempo real", "Decisão com dados", "R$ 500k+ Monitorados"],
      link: whatsappUrl2,
      external: true
    }
  ];

  return (
    <>
      <Navbar />
      
      <main className="flex-1 bg-primary text-text-main font-sans overflow-hidden">
        {/* HERO SECTION */}
        <section className="relative min-h-[50dvh] flex items-center justify-center pt-36 pb-20 px-6 lg:px-12 border-b border-white/5 bg-gradient-to-b from-secondary/20 to-primary">
          <div className="container mx-auto max-w-5xl text-center relative z-10">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-purple/20 bg-accent-purple/5 mb-6">
                <span className="text-accent-blue text-xs font-bold tracking-widest uppercase">Cases de Sucesso</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-extrabold tracking-tight leading-tight text-white mb-6">
                Projetos que impulsionam <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">negócios reais</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection delay={0.15}>
              <p className="text-lg md:text-xl text-text-light font-light max-w-[60ch] mx-auto leading-relaxed">
                Desenvolvemos infraestrutura de tráfego, automações de CRM e plataformas web de alta conversão para marcas que buscam liderança de mercado.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* CASE GRID */}
        <section className="py-24 px-6 lg:px-12 bg-primary">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {cases.map((project, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="group bg-secondary/20 border border-white/5 rounded-3xl p-6 hover:border-accent-purple/20 transition-all duration-500 flex flex-col justify-between h-full">
                    
                    <div>
                      {/* Image Frame */}
                      <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-2xl mb-8 border border-white/5">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                        <span className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 border border-white/10 text-white text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>

                      {/* Content */}
                      <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-accent-blue transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-text-light text-base leading-relaxed mb-8">
                        {project.desc}
                      </p>

                      {/* Metrics List */}
                      <div className="flex flex-wrap gap-2.5 mb-8">
                        {project.metrics.map((metric, i) => (
                          <div key={i} className="flex items-center gap-1.5 px-3 py-1 bg-primary border border-white/10 rounded-full text-xs font-bold text-text-main">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue"></span>
                            {metric}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div>
                      {project.external ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold text-accent-purple hover:text-accent-blue hover:gap-3 transition-all"
                        >
                          Verificar Viabilidade Comercial <FaArrowRight className="rotate-[-45deg] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <Link
                          href={project.link}
                          className="inline-flex items-center gap-2 text-sm font-bold text-accent-purple hover:text-accent-blue hover:gap-3 transition-all"
                        >
                          Ver Estudo de Caso <FaArrowRight />
                        </Link>
                      )}
                    </div>

                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS EDITORIAIS */}
        <section className="py-24 px-6 lg:px-12 bg-secondary/10 border-t border-white/5">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-5">
                <AnimatedSection>
                  <h2 className="text-accent-blue font-bold tracking-[0.15em] uppercase text-xs mb-3">Diferenciais</h2>
                  <h3 className="text-3xl md:text-5xl font-heading text-white font-bold leading-tight mb-6">
                    Por que marcas líderes escolhem a Klyon?
                  </h3>
                  <p className="text-text-light text-base leading-relaxed font-light mb-8">
                    Não desenvolvemos apenas layouts bonitos ou apertamos botões em plataformas de anúncios. Entregamos infraestrutura comercial de alto valor.
                  </p>
                </AnimatedSection>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Design sob Medida", desc: "Nada de templates prontos. Criamos páginas focadas em aumentar a percepção de valor do seu negócio." },
                  { title: "Rastreabilidade Total", desc: "Nossos funis mostram exatamente qual criativo, palavra ou lead gerou retorno real no seu bolso." },
                  { title: "Automação Estável", desc: "Robôs integrados que reduzem a sobrecarga operacional da sua equipe comercial." },
                  { title: "Escala Sustentável", desc: "Planejamento financeiro para otimizar e escalar o tráfego sem queimar orçamento de forma desnecessária." }
                ].map((item, index) => (
                  <AnimatedSection key={index} delay={index * 0.15}>
                    <div className="bg-secondary/30 border border-white/5 p-6 rounded-2xl h-full">
                      <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <FaCircleCheck className="text-accent-purple" size={16} />
                        {item.title}
                      </h4>
                      <p className="text-text-light text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-28 relative overflow-hidden bg-primary border-t border-white/5">
          <div className="container mx-auto px-6 lg:px-12 text-center max-w-4xl relative z-10">
            <AnimatedSection>
              <h2 className="text-4xl md:text-6xl font-heading text-white font-extrabold mb-6 leading-tight">
                Deseja um projeto de <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">alto impacto?</span>
              </h2>
              <p className="text-text-light text-lg md:text-xl mb-10 font-light max-w-2xl mx-auto leading-relaxed">
                Entre em contato com nossa equipe comercial. Analisaremos sua estrutura atual e traçaremos o melhor caminho para aceleração de leads e vendas.
              </p>
              <a
                href={whatsappUrl1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-10 py-5 rounded-2xl bg-white text-black font-extrabold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-105 transition-all duration-300"
              >
                Conversar com Especialista
              </a>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
