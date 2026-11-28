"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightDots, FaChartLine, FaCheck, FaUserCheck, FaShield } from "react-icons/fa6";

export default function HeroGrowthChart() {
  const [conversionRate, setConversionRate] = useState(6.4);

  // Live conversion rate micro animation
  useEffect(() => {
    const interval = setInterval(() => {
      setConversionRate((prev) => +(prev + (Math.random() * 0.2 - 0.08)).toFixed(1));
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-xl mx-auto rounded-3xl p-6 sm:p-8 glass-panel shadow-[0_20px_50px_rgba(30, 109, 255,0.15)] border border-[var(--border-color)] overflow-hidden group">
      {/* Dynamic Ambient Glow Lights (Purple & Blue) */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#1e6dff]/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-[#19c6ff]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info Bar */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#1e6dff]/10 border border-[#1e6dff]/30 flex items-center justify-center text-[#1e6dff]">
            <FaChartLine size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1e6dff]">
                Otimização de Tráfego ao Vivo
              </span>
            </div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Klyon Performance Engine v4.8
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[11px] font-bold">
          <FaShield /> <span>100% Auditado</span>
        </div>
      </div>

      {/* Main Performance Banner */}
      <div className="mb-6 bg-[var(--bg-main)] p-4 sm:p-5 rounded-2xl border border-[var(--border-color)] relative overflow-hidden">
        <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-1">
          Índice de Eficiência de Campanhas
        </span>
        <div className="flex items-baseline justify-between flex-wrap gap-2">
          <motion.span
            key={conversionRate}
            initial={{ opacity: 0.8, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[#1e6dff] via-[#19c6ff] to-[#19c6ff]"
          >
            {conversionRate}% Conversão
          </motion.span>

          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
            <FaArrowUpRightDots /> Alta Performance
          </span>
        </div>
      </div>

      {/* SVG Interactive Growth Curve Graphic (Purple to Cyan Blue) */}
      <div className="relative h-44 sm:h-52 w-full my-4">
        <svg
          viewBox="0 0 500 200"
          className="w-full h-full overflow-visible drop-shadow-[0_10px_20px_rgba(30, 109, 255,0.2)]"
        >
          <defs>
            <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e6dff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#19c6ff" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e6dff" />
              <stop offset="50%" stopColor="#19c6ff" />
              <stop offset="100%" stopColor="#19c6ff" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1="0" y1="40" x2="500" y2="40" stroke="var(--border-color)" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="0" y1="90" x2="500" y2="90" stroke="var(--border-color)" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="0" y1="140" x2="500" y2="140" stroke="var(--border-color)" strokeDasharray="4 4" strokeWidth="1" />

          {/* Area under line */}
          <path
            d="M 0 170 Q 120 160 200 110 T 400 40 L 500 20 L 500 200 L 0 200 Z"
            fill="url(#curveGradient)"
          />

          {/* Animated Main Line */}
          <motion.path
            d="M 0 170 Q 120 160 200 110 T 400 40 L 500 20"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
          />

          {/* Dynamic Data Pulsing Nodes */}
          <circle cx="200" cy="110" r="6" fill="#1e6dff" className="animate-ping" />
          <circle cx="200" cy="110" r="5" fill="#1e6dff" />

          <circle cx="400" cy="40" r="6" fill="#19c6ff" className="animate-ping" />
          <circle cx="400" cy="40" r="5" fill="#19c6ff" />

          <circle cx="500" cy="20" r="8" fill="#38bdf8" />
        </svg>

        {/* Floating Interactive Badge Overlays */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-2 left-6 glass-panel px-3 py-1.5 rounded-xl text-[11px] font-bold text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 shadow-lg"
        >
          <FaCheck className="text-emerald-500" /> Custo por Lead Reduzido
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-4 right-4 glass-panel px-3.5 py-2 rounded-xl text-xs font-bold text-white border border-[#1e6dff]/40 flex items-center gap-2 shadow-xl"
        >
          <div className="w-2 h-2 rounded-full bg-[#1e6dff] animate-ping" />
          <span>Leads Qualificados no WhatsApp</span>
        </motion.div>
      </div>

      {/* Footer Features summary */}
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[var(--border-color)] text-center text-[11px] font-medium text-[var(--text-secondary)]">
        <div className="flex items-center justify-center gap-1">
          <FaUserCheck className="text-[#1e6dff]" /> <span>Públicos Validados</span>
        </div>
        <div className="flex items-center justify-center gap-1">
          <FaChartLine className="text-[#19c6ff]" /> <span>Meta & Google Ads</span>
        </div>
        <div className="flex items-center justify-center gap-1">
          <FaCheck className="text-emerald-500" /> <span>Previsibilidade</span>
        </div>
      </div>
    </div>
  );
}
