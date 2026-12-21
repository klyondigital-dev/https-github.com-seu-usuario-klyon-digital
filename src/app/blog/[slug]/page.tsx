import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS, getPost, formatDate } from "@/lib/posts";
import { SITE, WHATS } from "@/lib/localPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${SITE}/blog/${post.slug}/`;
  return {
    title: `${post.title} | Klyon Digital`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      locale: "pt_BR",
      siteName: "Klyon Digital",
      publishedTime: post.date,
      images: [{ url: "/og-klyon.png", width: 1200, height: 630 }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE}/blog/${post.slug}/`;
  const whats = `https://wa.me/${WHATS}?text=${encodeURIComponent(`Olá! Li o artigo "${post.title}" no site da Klyon e quero conversar.`)}`;
  const outros = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "pt-BR",
      mainEntityOfPage: url,
      image: `${SITE}/og-klyon.png`,
      author: { "@type": "Organization", name: "Klyon Digital", url: SITE },
      publisher: { "@type": "Organization", name: "Klyon Digital", logo: { "@type": "ImageObject", url: `${SITE}/logo-klyon.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Klyon Digital", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main className="flex-1 bg-[var(--bg-main)] text-[var(--text-primary)]">
        <article className="pt-36 pb-16 px-4 sm:px-6 lg:px-12">
          <div className="container mx-auto max-w-3xl">
            <nav aria-label="Navegação estrutural" className="text-xs text-[var(--text-secondary)] mb-6">
              <Link href="/" className="hover:text-[#19c6ff]">Início</Link> /{" "}
              <Link href="/blog/" className="hover:text-[#19c6ff]">Blog</Link>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight leading-tight mb-5">{post.title}</h1>
            <p className="text-xs text-[var(--text-secondary)] mb-10">
              Por Klyon Digital · {formatDate(post.date)} · {post.readingMinutes} min de leitura
            </p>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-10">{post.intro}</p>

            {post.sections.map((s) => (
              <section key={s.h2} className="mb-10">
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">{s.h2}</h2>
                {s.p?.map((t) => (
                  <p key={t.slice(0, 40)} className="text-[var(--text-secondary)] leading-relaxed mb-4">{t}</p>
                ))}
                {s.list && (
                  <ul className="list-disc pl-6 space-y-2 text-[var(--text-secondary)] leading-relaxed mb-4">
                    {s.list.map((t) => <li key={t.slice(0, 40)}>{t}</li>)}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-12 bg-[var(--bg-card)] border border-[#1e6dff]/40 rounded-2xl p-8">
              <p className="text-sm text-[var(--text-secondary)] mb-2">Serviço relacionado</p>
              <Link href={`/${post.related}/`} className="text-xl font-heading font-bold hover:text-[#19c6ff]">
                {post.relatedLabel} →
              </Link>
              <div className="mt-6">
                <a
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#1e6dff] to-[#19c6ff] text-white font-extrabold hover:scale-105 transition-transform"
                >
                  <FaWhatsapp size={18} /> Diagnóstico gratuito no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </article>

        <section className="py-16 px-4 sm:px-6 lg:px-12 border-t border-[var(--border-color)]">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-2xl font-heading font-bold mb-6">Leia também</h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {outros.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`} className="block h-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 hover:border-[#1e6dff] transition-colors">
                    <h3 className="font-bold leading-snug">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
