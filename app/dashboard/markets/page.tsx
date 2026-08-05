"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState("ALL CORES");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const categories = ["ALL CORES", "LAYER 1", "DEFI NETS", "QUANTUM AI"];

  const marketAssets = [
    { name: "Bitcoin", symbol: "BTC", price: "64,920.00", change: "+3.24%", high: "65,400", low: "63,120", volume: "2.1B Core", cap: "1.28T", glow: "from-amber-500/20 to-orange-600/5", trend: [40, 45, 42, 48, 46, 52, 50] },
    { name: "Ethereum", symbol: "ETH", price: "3,450.25", change: "-1.12%", high: "3,510", low: "3,410", volume: "840M Node", cap: "415B", glow: "from-blue-500/20 to-indigo-600/5", trend: [35, 32, 34, 31, 33, 29, 30] },
    { name: "Solana", symbol: "SOL", price: "142.80", change: "+12.45%", high: "145.00", low: "124.50", volume: "410M Orbit", cap: "66B", glow: "from-purple-500/20 to-fuchsia-600/5", trend: [10, 15, 18, 22, 25, 28, 35] },
    { name: "Nexora Core", symbol: "NEXR", price: "2.45", change: "+24.18%", high: "2.60", low: "1.95", volume: "180M Sync", cap: "1.2B", glow: "from-cyan-500/25 to-blue-600/5", trend: [5, 8, 12, 14, 19, 22, 30] },
  ];

  const filteredAssets = marketAssets.filter(asset => 
    asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 font-mono text-[var(--text-body)]">
      
      {/* 🌌 CONTROLS BAR: سرچ شیشه‌ای */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-[var(--bg-panel)] via-[var(--bg-secondary)] to-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div>
          <div className="text-[10px] text-cyan-400/80 uppercase tracking-[4px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse" />
            Quantum Core Assets Network
          </div>
          <h2 className="text-xl font-black text-[var(--text-primary)] tracking-wider mt-1">CORE LEDGER GRID</h2>
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="[ SCAN VECTOR ASSET... ]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-3 pl-4 text-xs rounded-xl bg-[var(--surface-elevated)] border border-[var(--sidebar-border)] text-cyan-400 outline-none focus:border-cyan-400/30 font-mono placeholder-[var(--text-muted)] transition-all shadow-inner"
          />
          <div className="absolute right-3 top-3.5 w-1.5 h-1.5 rounded-full bg-cyan-400/40" />
        </div>
      </div>

      {/* 🛰️ TABS */}
      <div className="flex gap-2 overflow-x-auto pb-1 text-[11px] no-scrollbar">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-bold tracking-widest relative whitespace-nowrap transition-all border ${
                isActive 
                  ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_20px_rgba(34,211,238,0.05)]" 
                  : "bg-transparent text-[var(--text-muted)] border-transparent hover:text-[var(--text-secondary)]"
              }`}
            >
              {isActive && (
                <motion.div layoutId="marketTabGlow" className="absolute inset-0 rounded-xl border-b border-cyan-400 pointer-events-none" />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* 💎 ULTRA GALAXY CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredAssets.map((asset, index) => {
          const isPositive = asset.change.startsWith("+");
          const isHovered = hoveredCard === index;

          return (
            <motion.div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative p-6 rounded-2xl bg-gradient-to-b from-[var(--card-bg)] to-[var(--table-header)] border border-[var(--border-muted)] backdrop-blur-xl flex flex-col justify-between h-[230px] cursor-pointer overflow-hidden group transition-all duration-500 shadow-2xl"
            >
              {/* هاله انفجار نوری کهکشانی در پشت کارت هنگام هاور */}
              <div className={`absolute -inset-px bg-gradient-to-b ${asset.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0 rounded-2xl`} />
              
              {/* خط نئونی محیطی باریک Micro-Glow */}
              <div className="absolute inset-0 border border-cyan-400/0 group-hover:border-cyan-400/10 rounded-2xl transition-all duration-500 pointer-events-none" />

              {/* CARD TOP: نام ارز و آیکون هولوگرام */}
              <div className="flex justify-between items-start relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[var(--surface-input)] border border-[var(--card-border)] flex items-center justify-center font-bold text-xs text-[var(--text-secondary)] group-hover:border-cyan-500/30 transition-all group-hover:shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                    {asset.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <span className="font-black text-sm text-[var(--text-primary)] tracking-wider block">{asset.symbol}/USDT</span>
                    <span className="text-[10px] text-[var(--text-muted)] tracking-wide font-normal">{asset.name}</span>
                  </div>
                </div>
                
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-tighter ${
                  isPositive ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                }`}>
                  {asset.change}
                </span>
              </div>

              {/* CARD MIDDLE: مینی ترند چارت خطی */}
              <div className="h-10 w-full my-4 opacity-40 group-hover:opacity-90 transition-all duration-500 relative z-10 flex items-center">
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={`grad-${index}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isPositive ? "#22d3ee" : "#f87171"} stopOpacity="0.2" />
                      <stop offset="100%" stopColor={isPositive ? "#22d3ee" : "#f87171"} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* سایه پرکننده زیر خط */}
                  <path
                    fill={`url(#grad-${index})`}
                    d={`M0,30 ` + asset.trend.map((val, i) => `L${(i * 100) / (asset.trend.length - 1)},${30 - val}`).join(" ") + ` L100,30 Z`}
                  />
                  {/* خط اصلی نمودار */}
                  <polyline
                    fill="none"
                    stroke={isPositive ? "#22d3ee" : "#f87171"}
                    strokeWidth="1.5"
                    points={asset.trend.map((val, i) => `${(i * 100) / (asset.trend.length - 1)},${30 - val}`).join(" ")}
                  />
                </svg>
              </div>

              {/* CARD BOTTOM: قیمت نهایی و دیتای ترمینال */}
              <div className="flex justify-between items-end border-t border-[var(--border-muted)] pt-3 relative z-10">
                <div>
                  <span className="text-[9px] text-[var(--text-muted)] block uppercase tracking-wider">Index Price</span>
                  <span className="text-base font-black text-[var(--text-primary)] tracking-wide font-mono group-hover:text-cyan-300 transition-colors">
                    ${asset.price}
                  </span>
                </div>
                <div className="text-right font-mono text-[9px] text-[var(--text-muted)] space-y-0.5">
                  <div>V: <span className="text-[var(--text-secondary)]">{asset.volume}</span></div>
                  <div>C: <span className="text-[var(--text-secondary)]">${asset.cap}</span></div>
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredAssets.length === 0 && (
        <div className="text-center py-12 rounded-2xl border border-dashed border-[var(--sidebar-border)] text-[var(--text-muted)] text-xs">
          [ SYSTEM ERROR: ZERO QUANTUM CORES ALIGNED TO ACTIVE SCANNER ]
        </div>
      )}

    </div>
  );
}