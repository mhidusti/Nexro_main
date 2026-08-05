"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, useScroll, useSpring, useReducedMotion } from "framer-motion";

// ---------- ICONS ----------
const Icons = {
  ai: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  voice: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 19v4M8 23h8" />
    </svg>
  ),
  track: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18M7 16l4-4 4 4 6-6" />
    </svg>
  ),
};

// ---------- DATA ----------
const SMALL_FEATURES = [
  { t: "AI Activation", d: "Neural adaptive rewriting system built for deep transformation.", i: <Icons.ai /> },
  { t: "Voice Engine", d: "Ultra-low latency speech interface with advanced emotional nuance.", i: <Icons.voice /> },
  { t: "Identity Tracking", d: "Continuous behavioral pattern analysis and architectural alignment.", i: <Icons.track /> },
];

const UNIFIED_EASE = [0.16, 1, 0.3, 1];

// ---------- CRYPTO CHART ----------
function CryptoChart() {
  const [btcPrice, setBtcPrice] = useState(94250.80);
  const [priceChange, setPriceChange] = useState(3.45);

  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.45) * 40;
      setBtcPrice(prev => Math.max(90000, prev + change));
      setPriceChange(prev => Math.max(-5, Math.min(12, prev + (change > 0 ? 0.02 : -0.01))));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full md:w-80 bg-[var(--hero-bg)]/60 border border-[var(--card-border)] p-6 rounded-3xl backdrop-blur-2xl relative overflow-hidden group hover:border-[#44d1fe]/30 transition-all duration-500">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="flex justify-between items-start mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-[var(--text-secondary)] tracking-[0.125em]">BTC / USDT</span>
          </div>
          <h4 className="text-2xl font-mono font-semibold text-[var(--text-primary)] mt-1 tracking-tight">
            ${btcPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </h4>
        </div>
        <span className={`text-sm font-mono px-3 py-1 rounded-xl border transition-colors ${priceChange >= 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>
          {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
        </span>
      </div>

      <div className="h-24 w-full relative -mx-1">
        <svg viewBox="0 0 200 60" className="w-full h-full stroke-cyan-400 fill-none stroke-[1.8]">
          <defs>
            <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            d="M 0 48 Q 30 18 55 38 T 105 12 T 155 42 T 200 8" 
          />
          <path d="M 0 48 Q 30 18 55 38 T 105 12 T 155 42 T 200 8 L 200 60 L 0 60 Z" fill="url(#chart-grad)" stroke="none" />
        </svg>
      </div>
    </div>
  );
}

// ---------- OPTIMIZED GALAXY BACKGROUND ----------
function GalaxyField() {
  const [stars, setStars] = useState<any[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const generated = Array.from({ length: 35 }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: depth > 0.7 ? Math.random() * 2.2 + 1.1 : Math.random() * 1.4 + 0.6,
        duration: Math.random() * 18 + 12,
        opacity: Math.random() * 0.5 + 0.3,
        glow: depth > 0.75,
      };
    });
    setStars(generated);
  }, []);

  if (stars.length === 0) return <div className="absolute inset-0 bg-[var(--hero-bg)]" />;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[var(--hero-bg)]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[1100px] h-[60vw] rounded-full opacity-25 blur-[120px] mix-blend-screen"
           style={{ background: "radial-gradient(circle, #22d3ee 20%, #3b82f6 50%, transparent 80%)" }} />

      <motion.div
        animate={shouldReduceMotion ? {} : { scale: [1, 1.06, 1], x: [-25, 25, -25] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[22%] right-[12%] w-[460px] h-[460px] rounded-full blur-[110px] opacity-15"
        style={{ background: "radial-gradient(circle, #8cc9dd, transparent 75%)" }}
      />

      <div className="absolute inset-0 opacity-[0.018]" 
           style={{ backgroundImage: "radial-gradient(rgba(103, 232, 249, 0.6) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />

      {stars.map((star, i) => (
        <motion.div
          key={i}
          animate={{ opacity: shouldReduceMotion ? [star.opacity] : [star.opacity * 0.45, star.opacity, star.opacity * 0.4] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.03 }}
          style={{
            position: "absolute",
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            borderRadius: "50%",
            background: "white",
            boxShadow: star.glow ? "0 0 10px #44d1fe" : "none",
            willChange: "opacity",
          }}
          className="transform-gpu"
        />
      ))}
    </div>
  );
}

// ---------- FEATURE CARD (Sweep مورب + ذوزنقه‌ای) ----------
function FeatureCard({ item, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: UNIFIED_EASE, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative h-full p-8 md:p-10 rounded-3xl overflow-hidden cursor-pointer border border-[var(--card-border)] bg-[var(--card-bg-solid)] backdrop-blur-xl hover:border-[var(--card-border)]"
    >
      {/* Sweep Border مورب (تغییر یافته به گرادیانت آبی امپرسیو) */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
        <div 
          className="absolute -inset-1 bg-gradient-to-br from-transparent via-[#44d1fe] via-50% to-transparent -skew-x-[25deg] scale-x-0 group-hover:scale-x-150 transition-transform duration-700 origin-left"
          style={{ filter: "blur(10px)" }}
        />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* هاور آیکون اکنون به رنگ آبی روشنِ کریستالی تغییر می‌کند */}
        <div className="text-[#44d1fe] mb-8 text-4xl transition-all duration-500 group-hover:scale-110 group-hover:text-[#9fe5ff]">
          {item.i}
        </div>

        <h3 className="text-2xl font-light tracking-tight text-[var(--text-primary)] mb-4 group-hover:text-[#e0e7ff] transition-colors">
          {item.t}
        </h3>

        <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed font-light flex-grow">
          {item.d}
        </p>

        {/* خط پایانی کارت‌ها اکنون هارمونی کاملا آبی دارد */}
        <div className="mt-8 h-px w-12 bg-[var(--surface-glass-hover)] group-hover:bg-[#44d1fe] transition-all duration-500" />
      </div>

      {/* Extra Shine */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
}

// ---------- MAIN COMPONENT ----------
export default function Features() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section ref={container} className="relative min-h-screen overflow-hidden bg-[var(--hero-bg)] text-[var(--text-primary)] px-6 py-32 md:py-40 flex flex-col justify-center theme-transition">
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <GalaxyField />
        {/* لایه شیشه‌ای پس‌زمینه اصلاح شد به طیف نچرال آبی نئون */}
        <div className="absolute w-[160%] h-[520px] rotate-[6deg] -left-[30%] bottom-[12%] pointer-events-none z-10"
             style={{ background: "linear-gradient(135deg, rgba(68, 209, 254, 0.025), rgba(59, 130, 246, 0.008))", backdropFilter: "blur(50px)" }} />
      </motion.div>

<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(125,211,252,0.15)_100%)] pointer-events-none z-20" />
      {/* Header */}
      <div className="text-center mb-20 md:mb-28 relative z-30">
        <span className="font-mono text-[10px] tracking-[0.4em] text-[var(--text-muted)] uppercase">NEURAL_CORE_v2.1</span>
        <h2 className="text-5xl md:text-6xl font-light tracking-[-0.03em] mt-4 bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
          Neural Capabilities
        </h2>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-3 gap-8 relative z-30">
        {SMALL_FEATURES.map((item, i) => (
          <FeatureCard key={i} item={item} index={i} />
        ))}

        {/* HERO CARD WITH SWEEP ANIMATION */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: UNIFIED_EASE, delay: 0.3 }}
          className="md:col-span-3 mt-6 p-10 md:p-16 rounded-3xl border border-[var(--border-muted)] backdrop-blur-3xl flex flex-col md:flex-row gap-12 md:gap-16 items-center justify-between relative overflow-hidden group"
style={{
  background: "linear-gradient(145deg, var(--card-bg-solid), var(--bg-panel))",
  boxShadow: "0 40px 80px -20px rgba(14,165,233,0.18)",
}}
        >
          {/* Sweep Border برای کارت هیرو بزرگ (تغییر یافته به تم آبی لوکس و مدرن) */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
            <div 
              className="absolute -inset-2 bg-gradient-to-r from-transparent via-[#44d1fe] to-transparent -skew-x-12 scale-x-0 group-hover:scale-x-[2] transition-transform duration-[1500ms] ease-in-out"
              style={{ filter: "blur(14px)" }}
            />
          </div>

          <div className="max-w-2xl relative z-10">
            <span className="font-mono text-xs tracking-[0.3em] text-[#44d1fe] bg-[#44d1fe]/10 border border-[#44d1fe]/20 px-4 py-1.5 rounded-2xl inline-block mb-6">
              SYSTEM_CORE_V2.0.26
            </span>
            <h3 className="text-3xl md:text-4xl font-light tracking-tight mb-6">Neural Network Symbiosis</h3>
            <p className="text-[var(--text-secondary)] text-[15.2px] leading-relaxed">
              Direct integration with proprietary large-scale models. Our symbiotic engine continuously adapts to your cognitive architecture, enabling deep structural transformation through real-time reinforcement.
            </p>
          </div>

          <div className="relative z-10 shrink-0 w-full md:w-auto">
            <CryptoChart />
          </div>

          <div className="absolute -right-20 -bottom-20 w-[520px] h-[520px] bg-gradient-to-tr from-[#44d1fe]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}