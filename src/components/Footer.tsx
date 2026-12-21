"use client";

import React from "react";
import { FaInstagram, FaWhatsapp, FaArrowUp, FaEnvelope } from "react-icons/fa6";
import KlyonLogo from "./KlyonLogo";
import { LOCAL_PAGES } from "@/lib/localPages";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[var(--bg-main)] text-[var(--text-primary)] pt-16 pb-8 border-t border-[var(--border-color)] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#1e6dff] to-transparent opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-4">
            <KlyonLogo size={40} className="text-[var(--text-primary)]" />
            <span className="text-2xl font-extrabold tracking-tight font-heading">
              KLYON <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] to-[#19c6ff]">DIGITAL</span>
            </span>
          </div>

          <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6 leading-relaxed">
            Agência de marketing digital em Montes Claros (MG) especializada em tráfego pago, criação de sites, SEO, Google Meu Negócio e automação de WhatsApp. Atendemos o Norte de Minas e todo o Brasil.
          </p>

          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/klyondigital"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-panel border border-[var(--border-color)] text-[#1e6dff] flex items-center justify-center hover:border-[#1e6dff] hover:scale-105 transition-all duration-300"
              aria-label="Instagram da Klyon Digital"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://wa.me/5538991568703"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-panel border border-[var(--border-color)] text-emerald-500 flex items-center justify-center hover:border-emerald-500 hover:scale-105 transition-all duration-300"
              aria-label="WhatsApp da Klyon Digital (38)"
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              href="https://wa.me/5538997368504"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-panel border border-[var(--border-color)] text-emerald-500 flex items-center justify-center hover:border-emerald-500 hover:scale-105 transition-all duration-300"
              aria-label="WhatsApp da Klyon Digital (38)"
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              href="mailto:klyondigital@gmail.com"
              className="w-10 h-10 rounded-xl glass-panel border border-[var(--border-color)] text-[#19c6ff] flex items-center justify-center hover:border-[#19c6ff] hover:scale-105 transition-all duration-300"
              aria-label="E-mail da Klyon Digital"
            >
              <FaEnvelope size={18} />
            </a>
          </div>
        </div>

        {/* Quick Nav Links (PT-BR) */}
        <div className="md:col-span-3">
          <h4 className="font-extrabold text-[var(--text-primary)] uppercase tracking-wider text-xs mb-4">
            Navegação Rápida
          </h4>
          <ul className="space-y-2.5 text-xs text-[var(--text-secondary)]">
            <li><a href="/#hero" className="hover:text-[#1e6dff] transition-colors">Início</a></li>
            <li><a href="/#social-proof" className="hover:text-[#1e6dff] transition-colors">Plataformas Dominadas</a></li>
            <li><a href="/#servicos" className="hover:text-[#1e6dff] transition-colors">Nossos Serviços</a></li>
            <li><a href="/#metodo" className="hover:text-[#1e6dff] transition-colors">Metodologia 4 Passos</a></li>
            <li><a href="/blog/" className="hover:text-[#1e6dff] transition-colors">Blog</a></li>
            <li><a href="/#contato" className="hover:text-[#1e6dff] transition-colors">Diagnóstico Gratuito</a></li>
          </ul>

          <h4 className="font-extrabold text-[var(--text-primary)] uppercase tracking-wider text-xs mt-8 mb-4">
            Serviços
          </h4>
          <ul className="space-y-2.5 text-xs text-[var(--text-secondary)]">
            {LOCAL_PAGES.map((p) => (
              <li key={p.slug}>
                <a href={`/${p.slug}/`} className="hover:text-[#1e6dff] transition-colors">{p.keyword}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info Column (PT-BR) */}
        <div className="md:col-span-4">
          <h4 className="font-extrabold text-[var(--text-primary)] uppercase tracking-wider text-xs mb-4">
            Canais de Atendimento
          </h4>
          <ul className="space-y-3 text-xs text-[var(--text-secondary)]">
            <li className="flex items-center gap-2.5">
              <FaWhatsapp className="text-emerald-500" />
              <a href="https://wa.me/5538991568703" target="_blank" rel="noopener noreferrer" className="hover:text-[#1e6dff] transition-colors">
                +55 (38) 99156-8703
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaWhatsapp className="text-emerald-500" />
              <a href="https://wa.me/5538997368504" target="_blank" rel="noopener noreferrer" className="hover:text-[#1e6dff] transition-colors">
                +55 (38) 99736-8504
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaEnvelope className="text-[#19c6ff]" />
              <a href="mailto:klyondigital@gmail.com" className="hover:text-[#1e6dff] transition-colors">
                klyondigital@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaInstagram className="text-[#1e6dff]" />
              <a href="https://www.instagram.com/klyondigital" target="_blank" rel="noopener noreferrer" className="hover:text-[#1e6dff] transition-colors">
                @klyondigital
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 mt-12 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row justify-between items-center text-xs text-[var(--text-secondary)]">
        <p>&copy; {new Date().getFullYear()} Klyon Digital. Todos os direitos reservados.</p>

        <button
          onClick={scrollToTop}
          className="mt-4 sm:mt-0 flex items-center gap-2 text-xs font-bold text-[#1e6dff] hover:underline"
        >
          <span>Voltar ao topo</span>
          <FaArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
}
