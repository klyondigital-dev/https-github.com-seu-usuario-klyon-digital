"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaXmark } from "react-icons/fa6";

export default function FloatingWhatsapp() {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl =
    "https://wa.me/5538991568703?text=Ol%C3%A1%21%20Estou%20no%20site%20da%20Klyon%20Digital%20e%20gostaria%20de%20falar%20com%20um%20especialista.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-auto">
      {/* Optional Helper Tooltip Notification Banner */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="glass-panel p-3 sm:p-4 rounded-2xl border border-[var(--border-color)] shadow-2xl max-w-xs text-xs font-medium text-[var(--text-primary)] relative group"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Fechar Notificação"
            >
              <FaXmark size={12} />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <strong className="text-emerald-500 font-extrabold">Especialista Online</strong>
            </div>

            <p className="text-[11px] text-[var(--text-secondary)]">
              Precisa de ajuda para aumentar suas vendas com tráfego pago? Fale conosco agora!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-5 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_10px_25px_rgba(16,185,129,0.4)] hover:shadow-[0_15px_35px_rgba(16,185,129,0.6)] hover:scale-105 transition-all duration-300 border border-emerald-400/40"
      >
        {/* Pulsing Outer Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-pulse pointer-events-none" />

        <FaWhatsapp size={22} className="group-hover:rotate-12 transition-transform shrink-0" />
        <span className="font-extrabold uppercase tracking-wider">Falar no WhatsApp</span>
      </a>
    </div>
  );
}
