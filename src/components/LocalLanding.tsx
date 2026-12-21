import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { FaCircleCheck, FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { CIDADES, LOCAL_PAGES, SITE, WHATS, type LocalPage } from "@/lib/localPages";

// Página local de serviço (SEO local + respostas claras para buscadores e IAs).
export default function LocalLanding({ page }: { page: LocalPage }) {
  const url = `${SITE}/${page.slug}/`;
  const whats = `https://wa.me/${WHATS}?text=${encodeURIComponent(page.whatsMsg)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.keyword,
      serviceType: page.serviceType,
      url,
      description: page.description,
      provider: {
        "@type": "MarketingAgency",
        name: "Klyon Digital",
        url: SITE,
        logo: `${SITE}/logo-klyon.png`,
        telephone: "+5538991568703",
        address: { "@type": "PostalAddress", addressLocality: "Montes Claros", addressRegion: "MG", addressCountry: "BR" },
      },
      areaServed: CIDADES.map((c) => ({ "@type": "City", name: `${c}, MG` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Klyon Digital", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: page.keyword, item: url },
      ],
    },
  ];

  const outras = LOCAL_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />

      <main className="flex-1 bg-[var(--bg-main)] text-[var(--text-primary)] overflow-hidden">
        {/* HERO */}
        <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-12 border-b border-[var(--border-color)] bg-[radial-gradient(circle_at_30%_20%,rgba(30,109,255,0.18),transparent_60%)]">
          <div className="container mx-auto max-w-5xl">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1e6dff]/30 bg-[#1e6dff]/10 mb-6">
                <FaLocationDot className="text-[#19c6ff]" size={12} />
                <span className="text-[#19c6ff] text-xs font-bold tracking-widest uppercase">{page.eyebrow}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight leading-tight mb-6">
                {page.h1[0]}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">{page.h1[1]}</span>
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-[65ch] leading-relaxed mb-10">{page.intro}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#1e6dff] to-[#19c6ff] text-white font-extrabold hover:scale-105 transition-transform"
                >
                  <FaWhatsapp size={20} /> Falar no WhatsApp
                </a>
                <Link
                  href="/#contato"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border border-[var(--border-color)] font-bold hover:border-[#1e6dff] transition-colors"
                >
                  Diagnóstico gratuito
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* O QUE FAZEMOS */}
        <section className="py-20 px-4 sm:px-6 lg:px-12">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-10">
              O que a Klyon Digital faz por você
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {page.bullets.map((b) => (
                <div key={b.title} className="bg-[var(--bg-card)] border border-[var(--border-color)] p-6 rounded-2xl">
                  <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                    <FaCircleCheck className="text-[#1e6dff] shrink-0" size={16} /> {b.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="py-20 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-color)]">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-10">Como funciona</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {page.steps.map((s, i) => (
                <li key={s.title} className="bg-[var(--bg-card)] border border-[var(--border-color)] p-6 rounded-2xl">
                  <span className="text-[#19c6ff] font-heading font-extrabold text-3xl">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg font-bold mt-2 mb-2">{s.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ÁREA DE ATENDIMENTO */}
        <section className="py-20 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-color)]">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Onde atendemos</h2>
            <p className="text-[var(--text-secondary)] max-w-[65ch] mb-8">
              Somos de Montes Claros e atendemos empresas de todo o Norte de Minas. Para outras cidades, o atendimento é 100% online.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {CIDADES.map((c) => (
                <li key={c} className="px-4 py-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-sm">
                  {c} (MG)
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-color)]">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-8">Perguntas frequentes</h2>
            <div className="space-y-4">
              {page.faq.map((f) => (
                <details key={f.q} className="group bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 open:border-[#1e6dff]/50">
                  <summary className="cursor-pointer font-bold list-none flex justify-between gap-4">
                    {f.q}
                    <span className="text-[#19c6ff] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-[var(--text-secondary)] mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* OUTROS SERVIÇOS + CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-color)] text-center">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6">
              Vamos colocar sua empresa{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">na frente?</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-8">Diagnóstico gratuito, sem compromisso.</p>
            <a
              href={whats}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-2xl bg-white text-black font-extrabold text-lg hover:scale-105 transition-transform"
            >
              <FaWhatsapp size={22} /> (38) 99156-8703
            </a>
            <nav aria-label="Outros serviços" className="mt-12 flex flex-wrap justify-center gap-3 text-sm">
              {outras.map((p) => (
                <Link key={p.slug} href={`/${p.slug}/`} className="text-[var(--text-secondary)] hover:text-[#19c6ff] underline-offset-4 hover:underline">
                  {p.keyword}
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
