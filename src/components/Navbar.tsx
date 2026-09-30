"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useTheme } from "./ThemeContext";
import { FaSun, FaMoon, FaArrowRight, FaWhatsapp } from "react-icons/fa6";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const whatsappUrl =
    "https://wa.me/5538991568703?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20um%20diagn%C3%B3stico%20gratuito%20com%20a%20Klyon%20Digital.";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-header py-3 shadow-lg shadow-[#7c3aed]/5" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7c3aed] to-[#0ea5e9] flex items-center justify-center font-extrabold text-white text-xl shadow-lg shadow-[#7c3aed]/30 group-hover:scale-105 transition-transform">
            K
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight font-heading">
              KLYON <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]">DIGITAL</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[var(--text-secondary)]">
              Aceleradora de Tráfego & Performance
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (PT-BR) */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-wider uppercase">
          <a href="#hero" className="hover:text-[#7c3aed] transition-colors py-1">Início</a>
          <a href="#social-proof" className="hover:text-[#7c3aed] transition-colors py-1">Plataformas</a>
          <a href="#servicos" className="hover:text-[#7c3aed] transition-colors py-1">Serviços</a>
          <a href="#metodo" className="hover:text-[#7c3aed] transition-colors py-1">Metodologia</a>
          <a href="#contato" className="hover:text-[#7c3aed] transition-colors py-1">Contato</a>
        </nav>

        {/* Action Controls: Theme Switcher + CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          {/* Modo Claro / Modo Escuro Toggle (PT-BR) */}
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema de cores"
            className="p-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[#7c3aed]/50 transition-all duration-300 text-sm flex items-center gap-2 group shadow-sm"
          >
            {theme === "dark" ? (
              <>
                <FaSun className="text-amber-400 group-hover:rotate-45 transition-transform" />
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white">Modo Claro</span>
              </>
            ) : (
              <>
                <FaMoon className="text-indigo-600 group-hover:-rotate-12 transition-transform" />
                <span className="text-[11px] font-semibold text-slate-700 group-hover:text-slate-900">Modo Escuro</span>
              </>
            )}
          </button>

          {/* Primary CTA Header Button in Purple & Blue Gradient */}
          <a
            href="#contato"
            className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] text-white px-6 py-2.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.45)] hover:-translate-y-0.5"
          >
            <span>Diagnóstico Gratuito</span>
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile controls & Menu Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Alternar Tema"
            className="p-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-sm"
          >
            {theme === "dark" ? <FaSun className="text-amber-400" /> : <FaMoon className="text-indigo-600" />}
          </button>

          <button
            className="p-2 text-current"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu Principal"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 w-full bg-current transition-all ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`block h-0.5 w-full bg-current transition-all ${isMobileMenuOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 w-full bg-current transition-all ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (PT-BR) */}
      <motion.div
        initial={false}
        animate={{ height: isMobileMenuOpen ? "auto" : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden glass-header border-b border-[var(--border-color)]"
      >
        <nav className="flex flex-col items-center gap-5 py-6 text-sm font-bold tracking-wider uppercase">
          <a href="#hero" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#7c3aed] transition-colors">Início</a>
          <a href="#social-proof" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#7c3aed] transition-colors">Plataformas</a>
          <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#7c3aed] transition-colors">Serviços</a>
          <a href="#metodo" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#7c3aed] transition-colors">Metodologia</a>
          <a href="#contato" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#7c3aed] transition-colors">Contato</a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center gap-2 bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] text-white px-8 py-3 rounded-full font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#7c3aed]/30"
          >
            <FaWhatsapp size={16} />
            <span>Falar no WhatsApp</span>
          </a>
        </nav>
      </motion.div>
    </header>
  );
}
