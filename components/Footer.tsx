"use client";

import React from "react";
import { motion } from "framer-motion";

const UNIFIED_EASE = [0.16, 1, 0.3, 1];

const FOOTER_LINKS = [
  {
    title: "Protocol",
    links: ["Core Engine", "Neural Node", "Liquidity", "Security Vault"],
  },
  {
    title: "Governance",
    links: ["Nexora DAO", "Proposals", "Tokenomics", "Foundation"],
  },
  {
    title: "Developers",
    links: ["Documentation", "GitHub OpenSource", "Neural API", "Bug Bounty"],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--footer-bg)] text-[var(--text-primary)] overflow-hidden border-t border-[var(--border-muted)] pt-24 pb-12 px-6 md:px-24 z-30 theme-transition">
      {/* 🔮 AMBIENT GLOW BACKGROUND */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90vw] md:w-[60vw] h-[300px] bg-gradient-to-t from-cyan-500/10 via-blue-600/3 to-transparent rounded-full blur-[120px] pointer-events-none z-0" />

      {/* MATRIX DECORATIVE LINES */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute top-0 left-[10%] md:left-[20%] w-px h-20 bg-gradient-to-b from-cyan-400/40 to-transparent" />
      <div className="absolute top-0 right-[10%] md:right-[20%] w-px h-14 bg-gradient-to-b from-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* 🔥 TOP SECTION: BRAND & NEWSLETTER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--border-muted)]">
          
          {/* BRAND ARCHITECTURE */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: UNIFIED_EASE }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-black text-black text-sm shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                N
              </div>
              <span className="text-2xl font-bold tracking-[0.15em] bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent uppercase">
                Nexora
              </span>
            </motion.div>
            
            <p className="text-[var(--text-secondary)] text-sm font-light max-w-sm leading-relaxed">
              The ultimate decentralized ecosystem engineered with proprietary neural computing layers and fluid human interfaces.
            </p>
          </div>

          {/* NEWSLETTER SUBSCRIPTION */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center justify-end gap-4 w-full">
            <div className="w-full max-w-md relative group">
              <input 
                type="email" 
                placeholder="Secure transmission endpoint (Email)" 
                className="w-full bg-[var(--surface-elevated)] border border-[var(--card-border)] rounded-2xl px-5 py-4 text-sm font-light tracking-wide text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:border-cyan-400/50 backdrop-blur-xl transition-all duration-300"
              />
              <div className="absolute inset-0 rounded-2xl border border-cyan-400/0 group-hover:border-cyan-400/10 pointer-events-none transition-all duration-500" />
            </div>
            <button className="whitespace-nowrap px-8 py-4 rounded-2xl bg-white text-black font-semibold text-sm tracking-wide hover:bg-cyan-400 transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] w-full sm:w-auto">
              Subscribe
            </button>
          </div>

        </div>

        {/* 🏢 MIDDLE SECTION: LINKS NAVIGATION */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10 py-16">
          
          {FOOTER_LINKS.map((category, idx) => (
            <div key={idx} className="lg:col-span-2 flex flex-col gap-5">
              <h4 className="font-mono text-xs tracking-[0.25em] text-[var(--text-muted)] uppercase">
                {category.title}
              </h4>
              <ul className="flex flex-col gap-3.5">
                {category.links.map((link, linkIdx) => (
                  <motion.li key={linkIdx} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                    <a href="#" className="text-[14px] font-light text-[var(--text-secondary)] hover:text-cyan-400 transition-colors duration-300">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}

          {/* SYSTEM METRICS CARD */}
          <div className="col-span-2 md:col-span-4 lg:col-span-6 flex justify-end items-start lg:items-center">
            <div className="bg-[var(--card-bg)] border border-[var(--border-muted)] p-6 rounded-2xl backdrop-blur-md max-w-xs w-full relative overflow-hidden group hover:border-cyan-500/20 transition-colors duration-500">
              <div className="absolute top-0 left-0 w-16 h-16 bg-cyan-500/5 rounded-full blur-xl" />
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">Core Network Status</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              <div className="text-xl font-mono text-[var(--text-primary)] tracking-tight">99.98% TPS</div>
              <p className="text-[11px] text-[var(--text-muted)] font-light mt-1.5 leading-relaxed">
                All semantic intelligence bridges and neural nodes are operating within peak parameters.
              </p>
            </div>
          </div>

        </div>

        {/* 🔒 BOTTOM SECTION: LEGAL & SOCIALS */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 pt-8 border-t border-[var(--border-muted)] relative z-10">
          
          {/* COPYRIGHT */}
          <div className="text-xs font-light text-[var(--text-muted)] tracking-wide font-mono">
            &copy; {currentYear} NEXORA ARCHITECTURE DESIGN BY MOA . ALL COGNITIVE RIGHTS RESERVED.
          </div>

          {/* CYBER SOCIAL LINKS */}
          <div className="flex items-center gap-6">
            {["X", "Discord", "Telegram", "Medium"].map((social, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="relative text-xs font-mono tracking-wider text-[var(--text-secondary)] hover:text-[#44d1fe] transition-colors duration-300 group py-1"
              >
                {social}
                <span className="absolute bottom-0 left-0 w-full h-px bg-[#44d1fe] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </div>

        </div>

      </div>

      {/* BIG BLURRED WATERMARK IN BACKGROUND */}
   
    </footer>
  );
}