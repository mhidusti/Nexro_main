"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, useScroll, useSpring } from "framer-motion";

// ---------- ICONS ----------
const Icons = {
  ai: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  voice: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 19v4M8 23h8" />
    </svg>
  ),
  track: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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

// ---------- LIVE CRYPTO CHART SUB-COMPONENT ----------
function CryptoChart() {
  const [btcPrice, setBtcPrice] = useState(94250.80);
  const [priceChange, setPriceChange] = useState(3.45);

  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.45) * 40;
      setBtcPrice(prev => prev + change);
      setPriceChange(prev => prev + (change > 0 ? 0.02 : -0.01));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full md:w-72 bg-black/40 border border-white/5 p-5 rounded-2xl backdrop-blur-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex justify-between items-center mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-zinc-400 tracking-wider">BTC / USDT</span>
          </div>
          <h4 className="text-xl font-mono font-bold text-white mt-1">
            ${btcPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h4>
        </div>
        <span className="text-xs font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          +{priceChange.toFixed(2)}%
        </span>
      </div>

      {/* SVG Live Vector Chart */}
      <div className="h-20 w-full relative">
        <svg viewBox="0 0 200 60" className="w-full h-full stroke-cyan-400 fill-none stroke-[1.5]">
          <defs>
            <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            d="M 0 45 Q 25 20 50 35 T 100 15 T 150 40 T 200 5" 
          />
          <path d="M 0 45 Q 25 20 50 35 T 100 15 T 150 40 T 200 5 L 200 60 L 0 60 Z" fill="url(#chart-grad)" stroke="none" />
        </svg>
      </div>
    </div>
  );
}

// ---------- DEEP GALAXY BACKGROUND ENGINE ----------
function GalaxyField() {
  const [starClusters, setStarClusters] = useState<any[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 60 }).map(() => {
      const depth = Math.random();
      let size = 0.8;
      let duration = 8;
      let opacity = 0.3;

      if (depth > 0.7) {
        size = Math.random() * 1.5 + 1.2;
        duration = 5;
        opacity = 0.7;
      } else if (depth > 0.4) {
        size = Math.random() * 0.8 + 0.8;
        duration = 10;
        opacity = 0.4;
      } else {
        size = Math.random() * 0.4 + 0.4;
        duration = 14;
        opacity = 0.2;
      }

      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        size,
        duration,
        opacity,
        glow: depth > 0.7 ? "0 0 8px rgba(68,209,254,0.6)" : "none",
      };
    });
    setStarClusters(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-black">
      {/* 🔮 هاله اصلی نئونی آبی (گرادیانت نوین عمیق در مرکز بکگراند) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[55vw] max-w-[1100px] rounded-full opacity-[0.25] blur-[150px] pointer-events-none mix-blend-screen"
        style={{
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.4) 20%, rgba(59, 131, 246, 0.54) 40%, rgba(147,51,234,0.03) 70%, transparent 100%)"
        }}
      />

      {/* 🔮 هاله فرعی متحرک جهت پویایی فضا */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], x: [-20, 20, -20], y: [10, -10, 10] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full blur-[130px] opacity-[0.15]"
        style={{ background: "radial-gradient(circle, rgba(140, 201, 221, 0.69) 0%, transparent 70%)" }}
      />
      
      {/* Quantum Grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(rgba(12, 194, 255, 0.64) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      {starClusters.map((star, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [star.opacity * 0.4, star.opacity, star.opacity * 0.4] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            borderRadius: "50%",
            background: "white",
            boxShadow: star.glow,
          }}
        />
      ))}
    </div>
  );
}

// ---------- 3D CARD COMPONENT ----------
function FeatureCard({ item, index }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateXSpring = useSpring(useTransform(y, [0, 1], [12, -12]), { damping: 25, stiffness: 200 });
  const rotateYSpring = useSpring(useTransform(x, [0, 1], [-12, 12]), { damping: 25, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setIsHovered(false); x.set(0.5); y.set(0.5); }}
      className="relative p-12 rounded-[28px] overflow-hidden cursor-pointer backdrop-blur-md z-30 transform-gpu"
      style={{
        background: "rgba(10, 10, 12, 0.4)",
        border: "1px solid rgba(255, 255, 255, 0.03)",
        transformStyle: "preserve-3d",
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        transform: "perspective(1200px)"
      }}
      animate={isHovered ? { y: -8 } : { y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="absolute inset-0 rounded-[28px] pointer-events-none transition-opacity duration-500" style={{ border: "1px solid rgba(68, 209, 254, 0.15)", opacity: isHovered ? 1 : 0 }} />
      <div style={{ transform: "translateZ(40px)", transition: "transform 0.4s ease" }}>
        <div className="text-[#44d1fe] mb-6 inline-block filter drop-shadow-[0_0_8px_rgba(68,209,254,0.3)]">{item.i}</div>
        <h3 className="text-white text-xl font-normal tracking-wide mb-3">{item.t}</h3>
        <p className="text-zinc-400 text-[14.5px] leading-relaxed font-light">{item.d}</p>
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(68,209,254,0.04),transparent_65%)]" />
    </motion.div>
  );
}

// ---------- MAIN FEATURES MODULE ----------
export default function Features() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section ref={container} className="relative min-h-screen overflow-hidden bg-black text-white px-6 py-40 flex flex-col justify-center">
      
      {/* پس‌زمینه و اسلاب نوری کاملاً مجزا شده */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <GalaxyField />
        
        {/* 📐 اسلاب بزرگ پس‌زمینه با زاویه معکوس [6deg] */}
        <div
          className="absolute w-[150%] h-[480px] rotate-[6deg] left-[-25%] bottom-[15%] pointer-events-none z-10"
          style={{
            background: "linear-gradient(135deg, rgba(68, 209, 254, 0.02), rgba(168, 85, 247, 0.005))",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
            borderTop: "1px solid rgba(255, 255, 255, 0.015)",
          }}
        />
      </motion.div>

      {/* وینیت تاریک لبه‌ها */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.9) 100%)] pointer-events-none z-20" />

      {/* HEADER CONTENT */}
      <div className="text-center mb-24 relative z-30">
        <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase block mb-4">// ENGINE_SPECIFICATIONS</span>
        <h2 className="text-4xl md:text-5xl font-extralight tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
          Neural Capabilities
        </h2>
     
      </div>

      {/* GRID STRUCTURE */}
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-3 gap-8 relative z-30">
        {SMALL_FEATURES.map((item, i) => (
          <FeatureCard key={i} item={item} index={i} />
        ))}

        {/* 🧠 کارت هیرو ارتقا یافته به همراه ماژول زنده کریپتو */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: UNIFIED_EASE, delay: 0.25 }}
          className="md:col-span-3 mt-4 relative p-10 md:p-14 rounded-[32px] overflow-hidden border border-white/[0.03] backdrop-blur-3xl z-30 flex flex-col md:flex-row gap-10 items-center justify-between"
          style={{
            background: "linear-gradient(145deg, rgba(15, 15, 20, 0.85) 0%, rgba(2, 2, 3, 0.98) 100%)",
            boxShadow: "0 30px 60px -15px rgba(0,0,0,0.8)"
          }}
        >
          <div className="max-w-xl relative z-40">
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#44d1fe] uppercase bg-[#44d1fe]/5 border border-[#44d1fe]/15 px-3 py-1 rounded-md inline-block mb-6">
              SYSTEM_CORE_V2.0.26
            </span>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-white mb-4">
              Neural Network Symbiosis
            </h3>
            <p className="text-zinc-400 text-[15px] leading-relaxed font-light">
              Direct integration with our proprietary large-scale neural models. Experience identity shifts at the core structural level. Our symbiotic engine adapts to your unique cognitive architecture, facilitating deep, lasting transformation through continuous, real-time reinforcement mechanisms.
            </p>
          </div>
          
          {/* بخش قرارگیری نمودار متحرک کریپتو */}
          <div className="relative z-40 shrink-0 w-full md:w-auto">
            <CryptoChart />
          </div>
          
          {/* هاله امبینت بسیار ملایم داخلی */}
          <div className="absolute -right-[5%] -bottom-[15%] w-[450px] h-[450px] bg-gradient-to-tr from-[#44d1fe]/5 to-transparent rounded-full blur-[90px] pointer-events-none z-10" />
        </motion.div>
      </div>
    </section>
  );
}