"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Custom Logo representing the brand's tooth logo
const LogoA3 = () => (
  <img
    src="/tooth-logo.png"
    alt="Logo Clínica A3"
    className="w-7 h-7 object-contain shrink-0 mix-blend-multiply"
  />
);

export default function A3Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Tratamentos", href: "#tratamentos" },
    { name: "Dr. Paulo Egídio", href: "#sobre-medico" },
    { name: "A Clínica", href: "#clinica" },
    { name: "FAQ", href: "#faq" },
  ];

  const whatsappUrl = "https://wa.me/5538998408398";

  const menuVariants = {
    closed: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.4,
        ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
      },
    },
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
      },
    },
  };

  const linkVariants = {
    closed: { y: 20, opacity: 0 },
    open: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
        ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <>
      {/* Floating Light Glass Pill Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] }}
        className="fixed top-0 left-0 right-0 z-50 mx-auto mt-6 w-[90%] max-w-5xl backdrop-blur-md bg-white/75 border border-[#0A5C4A]/10 rounded-full px-6 md:px-8 py-3 flex items-center justify-between shadow-[0_8px_30px_rgba(10,92,74,0.06)]"
      >
        {/* Brand/Logo */}
        <a href="#" className="flex items-center gap-2 group shrink-0">
          <LogoA3 />
          <span className="font-serif text-lg md:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#0A5C4A] to-[#0E755E]">
            Clínica A3
          </span>
          <span className="h-4 w-[1px] bg-[#0A5C4A]/20" />
          <span className="font-sans text-[9px] md:text-xs uppercase tracking-[0.2em] text-[#0A5C4A]/80 font-semibold group-hover:text-[#0A5C4A] transition-colors duration-300">
            Odonto
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-xs uppercase tracking-[0.15em] text-[#334155]/85 hover:text-[#0A5C4A] hover:shadow-[0_2px_0_rgba(10,92,74,0.3)] transition-all duration-300 py-1 font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 px-5 py-2 font-sans text-xs uppercase tracking-[0.15em] text-white font-bold bg-[#0A5C4A] rounded-full overflow-hidden hover:bg-[#0E755E] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_15px_rgba(10,92,74,0.2)]"
          >
            <span>Consultar</span>
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
              <span className="text-[10px] leading-none">↗</span>
            </div>
          </a>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded-full bg-[#0A5C4A]/5 border border-[#0A5C4A]/10 relative z-50 focus:outline-none cursor-pointer"
        >
          <div className="w-4 h-3 flex flex-col justify-between relative">
            <span
              className={`w-4 h-[1.5px] bg-[#0A5C4A] rounded-full transition-all duration-300 origin-center ${
                isOpen ? "rotate-45 absolute top-[5px]" : ""
              }`}
            />
            <span
              className={`w-3.5 h-[1.5px] bg-[#0A5C4A] rounded-full transition-all duration-300 self-end ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-[#0A5C4A] rounded-full transition-all duration-300 origin-center ${
                isOpen ? "-rotate-45 absolute top-[5px]" : ""
              }`}
            />
          </div>
        </button>
      </motion.nav>

      {/* Screen-filling Glass Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-3xl flex flex-col justify-center px-8"
          >
            {/* Background design accents */}
            <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-[radial-gradient(circle_at_center,rgba(10,92,74,0.04)_0%,transparent_60%)] pointer-events-none" />
            <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.03)_0%,transparent_60%)] pointer-events-none" />

            <div className="flex flex-col gap-6 max-w-md">
              <span className="font-serif text-[10px] uppercase tracking-[0.3em] text-[#0A5C4A] mb-4 font-semibold">
                Navegação
              </span>
              {navLinks.map((link, i) => (
                <motion.div key={link.name} custom={i} variants={linkVariants}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-3xl font-medium text-[#0F172A] hover:text-[#0A5C4A] transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}

              <motion.div
                custom={navLinks.length}
                variants={linkVariants}
                className="mt-8 pt-8 border-t border-[#0A5C4A]/10"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-3 px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-white font-bold bg-[#0A5C4A] rounded-full hover:bg-[#0E755E] transition-colors duration-300"
                >
                  <span>Agendar Consulta</span>
                  <span className="text-sm">↗</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
