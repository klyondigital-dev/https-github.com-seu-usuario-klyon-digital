import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS, formatDate } from "@/lib/posts";
import { SITE } from "@/lib/localPages";

const title = "Blog de Marketing Digital | Klyon Digital";
const description =
  "Artigos sobre tráfego pago, criação de sites, Google Meu Negócio, SEO e marketing para clínicas e advogados. Conteúdo prático da Klyon Digital, agência de Montes Claros (MG).";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE}/blog/` },
  openGraph: {
    title,
    description,
    url: `${SITE}/blog/`,
    type: "website",
    locale: "pt_BR",
    siteName: "Klyon Digital",
    images: [{ url: "/og-klyon.png", width: 1200, height: 630 }],
  },
};

export default function BlogIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog da Klyon Digital",
    url: `${SITE}/blog/`,
    publisher: { "@type": "Organization", name: "Klyon Digital", logo: `${SITE}/logo-klyon.png` },
    blogPost: POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE}/blog/${p.slug}/`,
      datePublished: p.date,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="flex-1 bg-[var(--bg-main)] text-[var(--text-primary)]">
        <section className="pt-36 pb-12 px-4 sm:px-6 lg:px-12 border-b border-[var(--border-color)] bg-[radial-gradient(circle_at_30%_20%,rgba(30,109,255,0.18),transparent_60%)]">
          <div className="container mx-auto max-w-5xl">
            <span className="text-[#19c6ff] text-xs font-bold tracking-widest uppercase">Blog</span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight leading-tight mt-3 mb-5">
              Marketing digital{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">sem enrolação</span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-[60ch]">
              Guias práticos sobre anúncios, sites, Google e atendimento para você atrair mais clientes.
            </p>
          </div>
        </section>
        <section className="py-16 px-4 sm:px-6 lg:px-12">
          <ul className="container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
            {POSTS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}/`}
                  className="block h-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 hover:border-[#1e6dff] transition-colors"
                >
                  <p className="text-xs text-[var(--text-secondary)] mb-2">
                    {formatDate(p.date)} · {p.readingMinutes} min de leitura
                  </p>
                  <h2 className="text-xl font-heading font-bold mb-3">{p.title}</h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
