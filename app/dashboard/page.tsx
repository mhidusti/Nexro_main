"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function DashboardPage() {
  const [timeframe, setTimeframe] = useState("1H");

  // دیتای شبیه‌سازی شده ترمینال برای حجم معاملات و دارایی‌ها
  const balanceData = {
    totalUSD: "48,259.12",
    btcEquivalent: "0.742190",
    dailyChange: "+5.34%",
  };

  const marketWatch = [
    { pair: "BTC/USDT", price: "64,920.00", change: "+3.2%", volume: "2.1B" },
    { pair: "ETH/USDT", price: "3,450.25", change: "-1.1%", volume: "840M" },
    { pair: "SOL/USDT", price: "142.80", change: "+12.4%", volume: "410M" },
  ];

  const recentOrders = [
    { id: "TX-9082", asset: "BTC", type: "BUY", amount: "0.024", price: "64,850", status: "FILLED" },
    { id: "TX-8941", asset: "SOL", type: "SELL", amount: "15.00", price: "141.20", status: "FILLED" },
    { id: "TX-8810", asset: "ETH", type: "BUY", amount: "1.200", price: "3,460", status: "PENDING" },
  ];

  return (
    <div className="space-y-6 font-mono text-[var(--text-body)]">
      
      {/* 1. BALANCE OVERVIEW PANEL (بخش بالای صفحه) */}
      <div className="p-6 rounded-2xl bg-[var(--bg-panel)] backdrop-blur-xl border border-cyan-500/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/[0.02] blur-3xl rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-[2px] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Main Command Node Asset Balance
            </div>
            <h1 className="text-3xl font-black text-[var(--text-primary)] tracking-wide mt-2">
              ${balanceData.totalUSD} <span className="text-xs text-[var(--text-secondary)] font-normal">USD</span>
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              ≈ {balanceData.btcEquivalent} BTC <span className="text-emerald-400 ml-2">{balanceData.dailyChange} (24h)</span>
            </p>
          </div>

          {/* اکشن‌های سریع ترمینال */}
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-bold hover:bg-cyan-500/20 transition-all">
              ⚡ Quick Deposit
            </button>
            <button className="px-4 py-2 rounded-lg bg-[var(--surface-input)] border border-[var(--card-border)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all">
              Extract Assets
            </button>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE ROW: CHART MATRIX & ORDER PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* شبیه‌ساز چارت به سبک پایگاه داده ترمینال بلومبرگ (گرید ۸) */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-[var(--bg-panel)] border border-[var(--sidebar-border)] flex flex-col justify-between h-[340px]">
          <div className="flex justify-between items-center border-b border-[var(--sidebar-border)]/60 pb-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[var(--text-primary)]">BTC/USDT REAL-TIME FEED</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400">CORE ENG ON</span>
            </div>
            {/* تایم‌فریم‌های سایبرپانکی */}
            <div className="flex gap-1 text-[10px]">
              {["1M", "15M", "1H", "4H", "1D"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`px-2 py-1 rounded transition-colors ${timeframe === t ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-[var(--text-muted)] hover:text-[var(--text-body)]"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* بدنه و بافت چارت هک‌گونه/نجومی */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden my-4 bg-[var(--surface-elevated)] rounded-xl border border-[var(--sidebar-border)]/40">
            {/* ریدارهای پس‌زمینه فضا */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_30px]" />
            
            {/* خط نموداری و فرضی وکتور */}
            <svg className="w-full h-full absolute inset-0 opacity-40" viewBox="0 0 500 200" preserveAspectRatio="none">
              <path d="M0,150 Q60,130 120,160 T240,90 T360,110 T480,40 L500,45" fill="none" stroke="#22d3ee" strokeWidth="2" />
              <path d="M0,160 Q60,140 120,170 T240,110 T360,130 T480,50 L500,55" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="4" />
            </svg>

            <span className="text-[10px] text-cyan-400/40 uppercase tracking-[4px] z-10 animate-pulse">
              [ Quant Orbit Core Terminal Rendering ]
            </span>
          </div>

          <div className="flex justify-between items-center text-[10px] text-[var(--text-muted)]">
            <span>INDEX: 64,912.44</span>
            <span>VOL: 14,412.09 BTC</span>
          </div>
        </div>

        {/* بخش مارکت واچ / اوردر پنل (گرید ۴) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-[var(--bg-panel)] border border-[var(--sidebar-border)] flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-[var(--text-primary)] tracking-wider uppercase border-b border-[var(--sidebar-border)] pb-3">
              ◈ Live Market Monitor
            </h3>
            <div className="mt-4 space-y-3">
              {marketWatch.map((m, i) => (
                <div key={i} className="flex justify-between items-center p-2 rounded-lg bg-[var(--surface-elevated)] border border-[var(--sidebar-border)]/50 hover:border-cyan-500/20 transition-all text-xs">
                  <span className="text-[var(--text-body)] font-bold">{m.pair}</span>
                  <div className="text-right">
                    <span className="text-[var(--text-primary)] block font-mono">{m.price}</span>
                    <span className={`text-[10px] ${m.change.startsWith("+") ? "text-emerald-400" : "text-red-400"}`}>
                      {m.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="w-full mt-4 p-2.5 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold hover:scale-[1.01] transition-all">
            Open Advanced Order Deck
          </button>
        </div>

      </div>

      {/* 3. LOWER ROW: PORTFOLIO & HISTORICAL LOGS */}
      <div className="p-5 rounded-2xl bg-[var(--bg-panel)] border border-[var(--sidebar-border)] space-y-4">
        <div className="flex justify-between items-center border-b border-[var(--sidebar-border)] pb-3">
          <h3 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
            📄 Recent Node Activities & Orders
          </h3>
          <span className="text-[9px] text-[var(--text-muted)]">SECURE DISPATCHED CONNECTION</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[var(--text-muted)] text-[11px] border-b border-[var(--sidebar-border)]">
                <th className="pb-2 font-medium">NODE ID</th>
                <th className="pb-2 font-medium">ASSET</th>
                <th className="pb-2 font-medium">VECTOR</th>
                <th className="pb-2 font-medium">AMOUNT</th>
                <th className="pb-2 font-medium">EXECUTION PRICE</th>
                <th className="pb-2 font-medium text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--divider)]">
              {recentOrders.map((order, i) => (
                <tr key={i} className="hover:bg-[var(--table-header)] transition-colors">
                  <td className="py-3 text-[var(--text-muted)] font-mono">{order.id}</td>
                  <td className="py-3 font-bold text-[var(--text-primary)]">{order.asset}</td>
                  <td className="py-3">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${order.type === "BUY" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                      {order.type}
                    </span>
                  </td>
                  <td className="py-3 text-[var(--text-body)]">{order.amount}</td>
                  <td className="py-3 font-mono text-[var(--text-secondary)]">${order.price}</td>
                  <td className="py-3 text-right">
                    <span className={order.status === "FILLED" ? "text-cyan-400" : "text-yellow-500 animate-pulse"}>
                      ● {order.status}
                    </span>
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