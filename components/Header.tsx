"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuItems = ["Home", "Features", "Docs", "Pricing"];

  // ✅ ترفند حل ارور هیدریشن: تا زمانی که در کلاینت ماونت نشده، هیچ ساختار شلوغی رندر نمی‌شود
  if (!mounted) {
    return <header className="fixed top-0 left-0 w-full z-[100] h-20 pointer-events-none" />;
  }

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] px-4 md:px-16 py-6 transition-all duration-500 flex justify-center"
      style={{ transform: "translateZ(9999px)" }}
    >
      {/* 🛸 کپسول پریمیوم نهایی */}
      <div
        className={`w-full max-w-7xl flex items-center justify-between px-8 py-4 rounded-[24px] md:rounded-full transition-all duration-500 relative overflow-hidden ${
          scrolled
            ? "bg-[#020a10]/75 backdrop-blur-2xl shadow-[0_30px_70px_rgba(0,243,255,0.18)] max-w-5xl py-3.5"
            : "bg-white/[0.01] backdrop-blur-md"
        }`}
      >
        {/* 📺 بافت نویز شیشه */}
        <div 
          className="absolute inset-0 opacity-[0.025] pointer-events-none mix-blend-overlay z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.80' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
          }}
        />

        {/* 💡 خط براق بالای لبه شیشه */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-10" />

        {/* ✨ حاشیه نئونی هوشمند با افکت لیزری دور تا دور */}
        <div 
          className={`absolute inset-0 rounded-[24px] md:rounded-full pointer-events-none transition-opacity duration-700 p-[1px] z-0 ${
            scrolled ? "opacity-100" : "opacity-30"
          }`}
          style={{
            background: scrolled 
              ? "linear-gradient(120deg, rgba(34,211,238,0.6), rgba(59,130,246,0.5), rgba(168,85,247,0.3), rgba(34,211,238,0.6))"
              : "linear-gradient(to right, rgba(255,255,255,0.1), rgba(34,211,238,0.2), rgba(255,255,255,0.1))",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "source-out",
            maskComposite: "exclude",
          }}
        />

        {/* ⚡ LOGO */}
        <div className="flex items-center gap-3 group cursor-pointer relative z-10">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute left-0 opacity-75" />
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,1)] relative" />
          <span className="text-sm md:text-base font-light tracking-[12px] text-white uppercase group-hover:text-cyan-300 transition-colors duration-500 pl-[12px]">
            NEXORA
          </span>
        </div>

        {/* 🕸️ NAVIGATION */}
        <nav className="hidden md:flex gap-1 relative z-10">
          {menuItems.map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-5 py-2 text-sm font-semibold tracking-wide text-cyan-100/70 hover:text-white transition-colors duration-300 relative rounded-full"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{ scale: 1.05, y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <span className="relative z-10">{item}</span>
              
              <AnimatePresence mode="popLayout">
                {hoveredIndex === index && (
                  <motion.span
                    layoutId="navHoverCapsule"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-transparent border border-cyan-400/30 rounded-full z-0 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                  />
                )}
              </AnimatePresence>
            </motion.a>
          ))}
        </nav>

        {/* 💳 MINIMALIST GLASS ACTION BUTTON */}
        <div className="relative z-10">
          <button className="relative overflow-hidden px-7 py-2 rounded-full bg-white/[0.05] border border-white/10 text-white font-medium text-sm transition-all duration-300 hover:bg-white/[0.12] hover:border-cyan-400/30 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:scale-[1.02] active:scale-[0.98] group">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <span className="relative z-10">Login</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}