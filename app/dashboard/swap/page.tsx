"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function SwapTerminalPage() {
  const [fromCoin, setFromCoin] = useState("BTC");
  const [toCoin, setToCoin] = useState("USDT");
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [slippage, setSlippage] = useState("0.5");

  // نرخ‌های تبدیل فرضی
  const conversionRates: { [key: string]: number } = {
    "BTC/USDT": 64920,
    "ETH/USDT": 3450,
    "SOL/USDT": 142.8,
    "USDT/BTC": 1 / 64920,
    "USDT/ETH": 1 / 3450,
    "USDT/SOL": 1 / 142.8,
  };

  const handleFromAmountChange = (val: string) => {
    setFromAmount(val);
    const pair = `${fromCoin}/${toCoin}`;
    if (conversionRates[pair] && val) {
      setToAmount((parseFloat(val) * conversionRates[pair]).toFixed(4));
    } else {
      setToAmount("");
    }
  };

  const handleSwapDirection = () => {
    setFromCoin(toCoin);
    setToCoin(fromCoin);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  return (
    <div className="space-y-8 font-mono text-[var(--text-body)] antialiased max-w-xl mx-auto pb-12">
      
      {/* 🌌 TITLE CORE */}
      <div className="text-center">
        <span className="text-[10px] text-cyan-400 tracking-[6px] uppercase block mb-1">Instant Liquidity Bridge</span>
        <h1 className="text-2xl font-black text-[var(--text-primary)] tracking-widest uppercase">QUANTUM ASSET SWAP</h1>
      </div>

      {/* 💎 MAIN SWAP CONTAINER (باکس شیشه‌ای بزرگ) */}
      <div className="rounded-3xl bg-[var(--card-bg)] border border-cyan-400/20 backdrop-blur-2xl p-6 relative overflow-hidden shadow-[0_0_60px_rgba(34,211,238,0.05)]">
        
        {/* هاله نورانی پشت کل باکس */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 blur-[80px] pointer-events-none" />

        {/* ۱. باکس مبدأ (FROM) */}
        <div className="p-4 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-muted)] space-y-2">
          <div className="flex justify-between items-center text-[10px] text-[var(--text-muted)]">
            <span>DISPATCH FROM</span>
            <span>Available: <strong className="text-[var(--text-secondary)]">0.4521 BTC</strong></span>
          </div>

          <div className="flex justify-between items-center gap-4">
            <input
              type="number"
              placeholder="0.00"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              className="bg-transparent text-xl font-bold text-[var(--text-primary)] outline-none w-full placeholder-[var(--text-muted)] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleFromAmountChange("0.4521")}
                className="px-2 py-1 text-[9px] font-black bg-cyan-500/10 border border-cyan-400/20 rounded text-cyan-400 hover:bg-cyan-500/20 transition-all"
              >
                MAX
              </button>
              <select 
                value={fromCoin} 
                onChange={(e) => setFromCoin(e.target.value)}
                className="bg-[var(--surface-input)] border border-[var(--card-border)] rounded-lg p-2 text-xs font-bold text-[var(--text-primary)] outline-none cursor-pointer"
              >
                <option value="BTC">BTC</option>
                <option value="ETH">ETH</option>
                <option value="SOL">SOL</option>
                <option value="USDT">USDT</option>
              </select>
            </div>
          </div>
        </div>

        {/* 🔄 دکمه چرخش نئونی وسط */}
        <div className="relative h-4 flex items-center justify-center z-10">
          <button 
            onClick={handleSwapDirection}
            className="w-10 h-10 rounded-full bg-[var(--surface-input)] border border-cyan-400/30 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:scale-105 transition-all active:scale-95 duration-300"
          >
            ⇅
          </button>
        </div>

        {/* ۲. باکس مقصد (TO) */}
        <div className="p-4 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-muted)] space-y-2 mt-2">
          <div className="flex justify-between items-center text-[10px] text-[var(--text-muted)]">
            <span>RECEIVE ESTIMATED</span>
            <span>Rate: <strong className="text-[var(--text-secondary)]">1 {fromCoin} ≈ {conversionRates[`${fromCoin}/${toCoin}`] || "..."} {toCoin}</strong></span>
          </div>

          <div className="flex justify-between items-center gap-4">
            <input
              type="text"
              placeholder="0.00"
              value={toAmount}
              readOnly
              className="bg-transparent text-xl font-bold text-[var(--text-primary)] outline-none w-full placeholder-[var(--text-muted)]"
            />
            
            <select 
              value={toCoin} 
              onChange={(e) => setToCoin(e.target.value)}
              className="bg-[var(--surface-input)] border border-[var(--card-border)] rounded-lg p-2 text-xs font-bold text-[var(--text-primary)] outline-none cursor-pointer"
            >
              <option value="USDT">USDT</option>
              <option value="BTC">BTC</option>
              <option value="ETH">ETH</option>
              <option value="SOL">SOL</option>
            </select>
          </div>
        </div>

        {/* ۳. تنظیم درصد خطای معامله (Slippage Tolerance) */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-[var(--text-muted)]">
            <span>SLIPPAGE TOLERANCE</span>
            <span className="text-cyan-400 font-bold">{slippage}%</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["0.1", "0.5", "1.0", "Auto"].map((val) => (
              <button
                key={val}
                onClick={() => setSlippage(val === "Auto" ? "0.5" : val)}
                className={`py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                  slippage === val || (val === "Auto" && slippage === "0.5")
                    ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-400"
                    : "bg-transparent border-[var(--border-muted)] text-[var(--text-muted)] hover:text-[var(--text-body)]"
                }`}
              >
                {val === "Auto" ? "Auto" : `${val}%`}
              </button>
            ))}
          </div>
        </div>

        {/* ۴. دکمه نهایی اجرای تراکنش */}
        <button className="w-full mt-6 py-3.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#2563eb] text-black font-black text-xs tracking-widest hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-[1.01] transition-all">
          EXECUTE QUANTUM SWAP
        </button>

      </div>

      {/* ۵. فیدبک اطلاعات تراکنش زیر باکس (Transaction Meta) */}
      <div className="p-4 rounded-2xl bg-[var(--table-header)] border border-[var(--border-muted)] space-y-2 text-[10px] text-[var(--text-muted)]">
        <div className="flex justify-between">
          <span>Routing Protocol</span>
          <span className="text-[var(--text-primary)]">Nexora HyperLiquidity v2 (AMM)</span>
        </div>
        <div className="flex justify-between">
          <span>Network Gas Fee</span>
          <span className="text-emerald-400">~$0.45 <span className="text-[var(--text-muted)]">(0.0001 ETH)</span></span>
        </div>
        <div className="flex justify-between">
          <span>Minimum Received</span>
          <span className="text-[var(--text-primary)]">{(parseFloat(toAmount) * 0.995 || 0).toFixed(4)} {toCoin}</span>
        </div>
      </div>

    </div>
  );
}