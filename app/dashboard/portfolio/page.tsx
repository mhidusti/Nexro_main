"use client";

import { motion } from "framer-motion";
import { useState } from "react";

// دیتای تحلیلی پورتفولیو
const assetAnalysis = [
  { name: "Bitcoin", symbol: "BTC", amount: "0.058 BTC", avgBuyPrice: "$62,500.00", currentPrice: "$96,430.50", pnl: "+54.28%", isPositive: true },
  { name: "Ethereum", symbol: "ETH", amount: "1.092 ETH", avgBuyPrice: "$2,850.00", currentPrice: "$3,420.15", pnl: "+20.00%", isPositive: true },
  { name: "Tether", symbol: "USDT", amount: "5,420.00 USDT", avgBuyPrice: "$1.00", currentPrice: "$1.00", pnl: "0.00%", isPositive: true, isStable: true },
];

export default function PortfolioPage() {
  const [timeframe, setTimeframe] = useState<"7D" | "1M" | "ALL">("1M");

  return (
    <div className="space-y-8">
      
      {/* هدر بخش پورتفولیو */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-wide text-[var(--text-primary)]">Portfolio Analytics</h1>
          <p className="text-sm text-[var(--text-faint)] mt-1">Deep-dive into investment performance, entry metrics, and net asset value (NAV) velocity.</p>
        </div>
        
        {/* فیلتر زمانی فریمور گراف */}
        <div className="flex bg-[var(--surface-glass)] p-1 rounded-xl gap-1 self-start sm:self-center border border-[var(--border-muted)]">
          {(["7D", "1M", "ALL"] as const).map((time) => (
            <button
              key={time}
              onClick={() => setTimeframe(time)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                timeframe === time ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/20" : "text-[var(--text-primary)]/40 hover:text-[var(--text-primary)]/80"
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* ۲. ردیف بالایی: نمودار خطی پیشرفت + کارت‌های وضعیت سود مرکب */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* نمودار خطی رشد پورتفولیو با SVG نئون */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border-muted)] pb-4">
            <div>
              <span className="text-xs text-[var(--text-primary)]/40 uppercase tracking-widest font-mono">Net Asset Value Curve</span>
              <h3 className="text-xl font-bold text-[var(--text-primary)] font-mono mt-1">$12,450.00</h3>
            </div>
            <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full">
              ▲ +24.5% ({timeframe})
            </span>
          </div>

          {/* بدنه چارت خطی متحرک با افکت Glow */}
          <div className="w-full h-48 my-6 relative flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 600 150" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* پر کردن زیر چارت */}
              <path d="M 0 150 L 0 120 Q 120 40 240 90 T 480 30 L 600 10 L 600 150 Z" fill="url(#chartGlow)" />
              
              {/* خط اصلی نئون */}
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                d="M 0 120 Q 120 40 240 90 T 480 30 L 600 10" 
                fill="none" 
                stroke="#22d3ee" 
                strokeWidth="2.5" 
                className="drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]"
              />
            </svg>
            
            {/* گرید افقی فرضی پشت چارت */}
            <div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] font-mono text-[var(--text-primary)]/20 px-1 pointer-events-none">
              <span>W1</span><span>W2</span><span>W3</span><span>W4</span>
            </div>
          </div>
        </div>

        {/* کارت‌های خلاصه وضعیت و توزیع ریسک */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-6 rounded-3xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] flex-1 relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-500/10 blur-2xl rounded-full" />
            <span className="text-xs text-[var(--text-primary)]/30 uppercase tracking-widest font-mono">Total Cumulative Profit</span>
            <h4 className="text-2xl font-black text-emerald-400 mt-2 font-mono">+$2,840.15</h4>
            <p className="text-xs text-[var(--text-primary)]/40 mt-1">All-time compounded return since activation.</p>
            <div className="mt-4 pt-3 border-t border-[var(--border-muted)] text-[11px] text-cyan-300 font-mono">
              Initial Principal: $9,609.85
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] flex-1 relative overflow-hidden group">
            <span className="text-xs text-[var(--text-primary)]/30 uppercase tracking-widest font-mono">Volatility / Risk Index</span>
            <div className="flex items-baseline gap-2 mt-2">
              <h4 className="text-2xl font-black text-amber-400 font-mono">Moderate</h4>
              <span className="text-xs text-[var(--text-primary)]/40 font-mono">(Beta: 1.14)</span>
            </div>
            <p className="text-xs text-[var(--text-primary)]/40 mt-1">Your index is optimized due to 25% stablecoin safety hedge.</p>
            <div className="mt-4 h-1.5 w-full bg-[var(--surface-glass)] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-400 to-amber-500 w-1/2 rounded-full" />
            </div>
          </div>
        </div>

      </div>

      {/* ۳. تحلیل جزئی قیمت‌های ورود و سود هولدینگ‌ها (Holding Metrics) */}
      <div className="p-6 rounded-3xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] shadow-xl">
        <h3 className="text-base font-bold text-[var(--text-primary)] mb-4">Holdings Analytics & Entry Efficiency</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-muted)] text-xs text-[var(--text-primary)]/40 uppercase tracking-wider font-mono">
                <th className="pb-3 pl-2">Asset</th>
                <th className="pb-3 text-right">Holding Balance</th>
                <th className="pb-3 text-right">Avg. Entry Price</th>
                <th className="pb-3 text-right">Current Price</th>
                <th className="pb-3 text-right pr-2">Holding PNL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--divider)] text-sm">
              {assetAnalysis.map((asset) => (
                <tr key={asset.symbol} className="hover:bg-[var(--table-header)] transition-colors">
                  <td className="py-4 pl-2 font-bold text-[var(--text-primary)]">
                    {asset.name} <span className="text-xs text-[var(--text-primary)]/40 font-mono font-normal ml-1">{asset.symbol}</span>
                  </td>
                  <td className="py-4 text-right font-mono font-medium text-[var(--text-primary)]/80">{asset.amount}</td>
                  <td className="py-4 text-right font-mono text-[var(--text-primary)]/60">{asset.avgBuyPrice}</td>
                  <td className="py-4 text-right font-mono text-cyan-300 font-semibold">{asset.currentPrice}</td>
                  <td className={`py-4 text-right font-mono font-bold pr-2 ${asset.isStable ? "text-[var(--text-primary)]/40" : "text-emerald-400"}`}>
                    {asset.pnl}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}