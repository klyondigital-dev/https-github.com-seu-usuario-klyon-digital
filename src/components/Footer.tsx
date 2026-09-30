"use client";

import React from "react";
import { FaInstagram, FaWhatsapp, FaArrowUp, FaEnvelope } from "react-icons/fa6";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[var(--bg-main)] text-[var(--text-primary)] pt-16 pb-8 border-t border-[var(--border-color)] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#7c3aed] to-transparent opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#0ea5e9] flex items-center justify-center font-extrabold text-white text-lg shadow-md shadow-[#7c3aed]/20">
              K
            </div>
            <span className="text-2xl font-extrabold tracking-tight font-heading">
              KLYON <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]">DIGITAL</span>
            </span>
          </div>

          <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6 leading-relaxed">
            Aceleradora de alta performance especializada em tráfego pago, funis de conversão e automações para empresas que buscam escala previsível.
          </p>

          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/klyon_digital"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-panel border border-[var(--border-color)] text-[#7c3aed] flex items-center justify-center hover:border-[#7c3aed] hover:scale-105 transition-all duration-300"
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
              className="w-10 h-10 rounded-xl glass-panel border border-[var(--border-color)] text-[#0ea5e9] flex items-center justify-center hover:border-[#0ea5e9] hover:scale-105 transition-all duration-300"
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
            <li><a href="#hero" className="hover:text-[#7c3aed] transition-colors">Início</a></li>
            <li><a href="#social-proof" className="hover:text-[#7c3aed] transition-colors">Plataformas Dominadas</a></li>
            <li><a href="#servicos" className="hover:text-[#7c3aed] transition-colors">Nossos Serviços</a></li>
            <li><a href="#metodo" className="hover:text-[#7c3aed] transition-colors">Metodologia 4 Passos</a></li>
            <li><a href="#contato" className="hover:text-[#7c3aed] transition-colors">Diagnóstico Gratuito</a></li>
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
              <a href="https://wa.me/5538991568703" target="_blank" rel="noopener noreferrer" className="hover:text-[#7c3aed] transition-colors">
                +55 (38) 99156-8703
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaWhatsapp className="text-emerald-500" />
              <a href="https://wa.me/5538997368504" target="_blank" rel="noopener noreferrer" className="hover:text-[#7c3aed] transition-colors">
                +55 (38) 99736-8504
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaEnvelope className="text-[#0ea5e9]" />
              <a href="mailto:klyondigital@gmail.com" className="hover:text-[#7c3aed] transition-colors">
                klyondigital@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaInstagram className="text-[#7c3aed]" />
              <a href="https://www.instagram.com/klyon_digital" target="_blank" rel="noopener noreferrer" className="hover:text-[#7c3aed] transition-colors">
                @klyon_digital
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 mt-12 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row justify-between items-center text-xs text-[var(--text-secondary)]">
        <p>&copy; {new Date().getFullYear()} Klyon Digital. Todos os direitos reservados.</p>

        <button
          onClick={scrollToTop}
          className="mt-4 sm:mt-0 flex items-center gap-2 text-xs font-bold text-[#7c3aed] hover:underline"
        >
          <span>Voltar ao topo</span>
          <FaArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
}
