import Link from "next/link";
import { CIDADES, LOCAL_PAGES } from "@/lib/localPages";
import { POSTS } from "@/lib/posts";

// Links internos para as páginas de serviço e o blog (ajuda o Google a descobrir e valorizar essas páginas).
export default function ServiceLinksSection() {
  return (
    <section id="atendimento" className="scroll-mt-24 py-24 bg-[var(--bg-main)] border-b border-[var(--border-color)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl">
        <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-[#1e6dff] mb-2 block">
          Montes Claros · Norte de Minas · Brasil
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[var(--text-primary)] mb-4">
          Agência de marketing digital em Montes Claros
        </h2>
        <p className="text-[var(--text-secondary)] max-w-[70ch] leading-relaxed mb-10">
          A Klyon Digital é uma agência de marketing digital de Montes Claros (MG). Atendemos presencialmente
          {" "}{CIDADES.slice(1, -1).join(", ")} e {CIDADES[CIDADES.length - 1]}, e de forma online empresas de todo o Brasil.
          Conheça cada serviço em detalhe:
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {LOCAL_PAGES.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${p.slug}/`}
                className="block h-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 hover:border-[#1e6dff] transition-colors"
              >
                <h3 className="font-bold text-[var(--text-primary)] mb-1">{p.keyword}</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[var(--text-primary)]">Do nosso blog</h2>
          <Link href="/blog/" className="text-sm font-bold text-[#1e6dff] hover:underline shrink-0">Ver todos os artigos →</Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {POSTS.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}/`}
                className="block h-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 hover:border-[#1e6dff] transition-colors"
              >
                <h3 className="font-bold text-[var(--text-primary)] leading-snug">{p.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
