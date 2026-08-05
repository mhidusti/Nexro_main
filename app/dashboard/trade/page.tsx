"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function TradePage() {
  const [tradeType, setTradeType] = useState("BUY");
  const [leverage, setLeverage] = useState(10);
  const [amount, setAmount] = useState("");

  // دیتای شبیه‌سازی شده اوردربوک ترمینال (آبی نئون و زرشکی فضا)
  const orderBook = {
    asks: [
      { price: "64,950.0", size: "0.421", total: "27.3K", depth: 80 },
      { price: "64,942.5", size: "1.205", total: "78.2K", depth: 65 },
      { price: "64,931.0", size: "0.890", total: "57.7K", depth: 40 },
    ],
    bids: [
      { price: "64,912.0", size: "2.140", total: "138.9K", depth: 90 },
      { price: "64,905.5", size: "0.550", total: "35.6K", depth: 55 },
      { price: "64,892.0", size: "1.112", total: "72.1K", depth: 30 },
    ]
  };

  return (
    <div className="space-y-6 font-mono text-[var(--text-body)]">
      
      {/* 🌌 TOP TICKER BAR: وضعیت لحظه‌ای جفت‌ارز اصلی */}
      <div className="p-4 rounded-xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] flex flex-wrap gap-6 items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center font-bold text-xs text-cyan-400">
            ₿
          </div>
          <div>
            <span className="font-black text-sm text-[var(--text-primary)] block tracking-wider">BTC / USDT</span>
            <span className="text-[9px] text-[var(--text-muted)]">[ QUANTUM NODE FED ]</span>
          </div>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] text-[var(--text-muted)] block uppercase tracking-wider">Index Price</span>
          <span className="text-sm font-black text-cyan-400 animate-pulse">$64,920.00</span>
        </div>

        <div className="space-y-0.5 hidden sm:block">
          <span className="text-[9px] text-[var(--text-muted)] block uppercase tracking-wider">24h Delta</span>
          <span className="text-xs font-bold text-emerald-400">+3.24%</span>
        </div>

        <div className="space-y-0.5 hidden md:block">
          <span className="text-[9px] text-[var(--text-muted)] block uppercase tracking-wider">24h Max Vector</span>
          <span className="text-xs font-bold text-[var(--text-primary)]">$65,400.00</span>
        </div>

        <div className="space-y-0.5 hidden lg:block">
          <span className="text-[9px] text-[var(--text-muted)] block uppercase tracking-wider">Node Velocity</span>
          <span className="text-xs font-bold text-purple-400">2.1B USDT</span>
        </div>
      </div>

      {/* 🚀 THREE-COLUMN COMMAND TERMINAL STRUCTURE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ۱. ستون سمت چپ: اوردربوک لایو (گرید ۳) */}
        <div className="lg:col-span-3 p-4 rounded-xl bg-[var(--bg-panel)] border border-[var(--sidebar-border)] flex flex-col justify-between h-[450px]">
          <div>
            <div className="text-[10px] text-[var(--text-muted)] tracking-wider uppercase border-b border-[var(--sidebar-border)] pb-2 mb-3">
              ◈ Live Order Book
            </div>
            
            {/* خریداران فرضی (Asks - Red Matrix) */}
            <div className="space-y-1.5">
              {orderBook.asks.map((ask, i) => (
                <div key={i} className="relative flex justify-between text-[11px] py-1 px-1.5 rounded hover:bg-[var(--table-header)] transition-all">
                  <div className="absolute inset-y-0 right-0 bg-red-500/[0.02] border-r border-red-500/20" style={{ width: `${ask.depth}%` }} />
                  <span className="text-red-400 font-bold z-10">{ask.price}</span>
                  <span className="text-[var(--text-secondary)] z-10">{ask.size}</span>
                  <span className="text-[var(--text-muted)] z-10 hidden xl:block">{ask.total}</span>
                </div>
              ))}
            </div>

            {/* قیمت وسط مارکت */}
            <div className="my-4 py-2 border-y border-[var(--sidebar-border)]/60 text-center">
              <span className="text-xs font-black text-[var(--text-primary)]">$64,920.00</span>
              <span className="text-[9px] text-[var(--text-muted)] block mt-0.5">Spread: $12.5 (0.02%)</span>
            </div>

            {/* فروشندگان فرضی (Bids - Green Matrix) */}
            <div className="space-y-1.5">
              {orderBook.bids.map((bid, i) => (
                <div key={i} className="relative flex justify-between text-[11px] py-1 px-1.5 rounded hover:bg-[var(--table-header)] transition-all">
                  <div className="absolute inset-y-0 right-0 bg-emerald-500/[0.02] border-r border-emerald-500/20" style={{ width: `${bid.depth}%` }} />
                  <span className="text-emerald-400 font-bold z-10">{bid.price}</span>
                  <span className="text-[var(--text-secondary)] z-10">{bid.size}</span>
                  <span className="text-[var(--text-muted)] z-10 hidden xl:block">{bid.total}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-[9px] text-[var(--text-muted)] text-center pt-2 border-t border-[var(--sidebar-border)]/40">
            [ MATRIX STREAM ALIGNED ]
          </div>
        </div>

        {/* ۲. ستون وسط: چارت هلوگرافیک و وضعیت پوزیشن (گرید ۵) */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[var(--bg-panel)] border border-[var(--sidebar-border)] flex flex-col justify-between h-[450px]">
          <div className="flex justify-between items-center border-b border-[var(--sidebar-border)] pb-2">
            <span className="text-[10px] text-cyan-400/80 tracking-widest uppercase">[ QUANT ORBIT FEED ]</span>
            <span className="text-[9px] text-[var(--text-muted)]">Hologram Engine v2</span>
          </div>

          {/* بدنه شبیه‌ساز چارت کوانتومی صرافی */}
          <div className="flex-1 my-4 bg-[var(--surface-elevated)] rounded-xl border border-[var(--border-muted)] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            {/* خطوط وکتور شبیه‌ساز کندل‌ها */}
            <svg className="w-full h-44 absolute bottom-4 opacity-50 px-2" viewBox="0 0 100 50" preserveAspectRatio="none">
              <path d="M0,45 L15,40 L30,42 L45,25 L60,28 L75,10 L90,15 L100,5" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
              <circle cx="75" cy="10" r="1.5" fill="#a855f7" className="animate-ping" />
            </svg>

            <span className="text-[10px] text-[var(--text-muted)] tracking-[3px] uppercase z-10 select-none">
              [ Terminal Chart Feed ]
            </span>
          </div>

          {/* ابزارهای مدیریت پوزیشن سریع زیر چارت */}
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="p-2 rounded bg-[var(--surface-input)] border border-[var(--sidebar-border)]">
              <span className="text-[var(--text-muted)] block">Cross</span>
              <span className="text-[var(--text-primary)] font-bold mt-0.5 block">10x</span>
            </div>
            <div className="p-2 rounded bg-[var(--surface-input)] border border-[var(--sidebar-border)]">
              <span className="text-[var(--text-muted)] block">Liq. Price</span>
              <span className="text-red-400 font-bold mt-0.5 block">$58,810</span>
            </div>
            <div className="p-2 rounded bg-[var(--surface-input)] border border-[var(--sidebar-border)]">
              <span className="text-[var(--text-muted)] block">Margin</span>
              <span className="text-cyan-400 font-bold mt-0.5 block">Isolated</span>
            </div>
          </div>
        </div>

        {/* ۳. ستون سمت راست: پنل ثبت سفارش پیشرفته (گرید ۴) */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-gradient-to-b from-[var(--card-bg)] to-transparent border border-[var(--border-muted)] backdrop-blur-xl flex flex-col justify-between h-[450px]">
          <div>
            {/* دکمه‌های انتخاب جهت معامله خرید/فروش */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-[var(--surface-floating)] rounded-xl border border-[var(--sidebar-border)]">
              <button
                onClick={() => setTradeType("BUY")}
                className={`py-2 rounded-lg text-xs font-black tracking-wider transition-all ${
                  tradeType === "BUY" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(52,211,153,0.1)]" : "text-[var(--text-muted)]"
                }`}
              >
                LONG [BUY]
              </button>
              <button
                onClick={() => setTradeType("SELL")}
                className={`py-2 rounded-lg text-xs font-black tracking-wider transition-all ${
                  tradeType === "SELL" ? "bg-red-500/10 text-red-400 border border-red-500/20 shadow-[0_0_15px_rgba(248,113,113,0.1)]" : "text-[var(--text-muted)]"
                }`}
              >
                SHORT [SELL]
              </button>
            </div>

            {/* فیلد قیمت و مقدار دهی */}
            <div className="mt-6 space-y-4 text-xs">
              <div className="space-y-1.5">
                <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wide">Execution Vector Price</span>
                <div className="relative">
                  <input type="text" value="64,920.00" disabled className="w-full p-2.5 bg-[var(--surface-input)] border border-[var(--sidebar-border)] rounded-lg text-[var(--text-secondary)] outline-none" />
                  <span className="absolute right-3 top-3 text-[10px] text-[var(--text-muted)]">USDT</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wide">Payload Size Amount</span>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-2.5 bg-[var(--surface-input)] border border-[var(--sidebar-border)] focus:border-cyan-500/30 text-[var(--text-primary)] rounded-lg outline-none transition-colors"
                  />
                  <span className="absolute right-3 top-3 text-[10px] text-[var(--text-muted)]">BTC</span>
                </div>
              </div>
            </div>

            {/* اسلایدر لوریج سایبرپانکی */}
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
                <span>LEVERAGE SPEED</span>
                <span className="text-cyan-400 font-bold">{leverage}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={leverage}
                onChange={(e) => setLeverage(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1 bg-[var(--surface-input)] rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* دکمه نهایی اجرای پوزیشن ترید */}
          <button className={`w-full p-3 rounded-xl font-black text-xs tracking-widest transition-all hover:scale-[1.01] ${
            tradeType === "BUY" 
              ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20" 
              : "bg-gradient-to-r from-red-500/20 to-rose-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20"
          }`}>
            EXECUTE {tradeType} COMMAND MATRIX
          </button>
        </div>

      </div>

    </div>
  );
}