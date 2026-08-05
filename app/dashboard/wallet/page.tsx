"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WalletPage() {
  const [copied, setCopied] = useState(false);

  // آدرس ولت شبیه‌سازی شده
  const walletAddress = "NX_0x71C...9A3f445";

  const cryptoBalances = [
    { symbol: "BTC", name: "Bitcoin", amount: "0.45210", value: "29,350.32", address: "bc1q...v9z2", network: "Mainnet" },
    { symbol: "ETH", name: "Ethereum", amount: "3.1245", value: "10,780.12", address: "0x71...3f44", network: "ERC-20" },
    { symbol: "SOL", name: "Solana", amount: "52.4000", value: "7,482.72", address: "A8fx...9KmL", network: "Native" },
    { symbol: "NEXR", name: "Nexora Core", amount: "260.000", value: "637.00", address: "0x98...aBc1", network: "Quantum Sync" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText("0x71C2496Eda3e5923bc5b452d3a1a457a9A3f445");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 font-mono text-[var(--text-body)]">
      
      {/* 🌌 ۱. MAIN QUANTUM VAULT DECK (کارت اصلی ولت) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* کارت کریستالی شیشه‌ای دارایی کل */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-gradient-to-br from-[var(--card-bg)] to-transparent border border-[var(--border-muted)] backdrop-blur-2xl relative overflow-hidden flex flex-col justify-between h-[220px] shadow-2xl">
          <div className="absolute top-[-20%] right-[-10%] w-72 h-72 bg-purple-500/[0.04] blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[20%] w-60 h-60 bg-cyan-400/[0.03] blur-3xl rounded-full pointer-events-none" />

          <div>
            <div className="text-[10px] text-cyan-400/80 uppercase tracking-[4px] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse" />
              Secure Quantum Crypt Vault
            </div>
            <h2 className="text-3xl font-black text-[var(--text-primary)] tracking-wide mt-3 font-mono">
              $48,250.16 <span className="text-xs text-[var(--text-muted)] font-normal">USD VALUE</span>
            </h2>
          </div>

          {/* کادر کپی کردن آدرس ولت به صورت هکری */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-4 border-t border-[var(--border-muted)]">
            <div className="space-y-1">
              <span className="text-[9px] text-[var(--text-muted)] block uppercase tracking-wider">Unified Dispatch Address</span>
              <button 
                onClick={handleCopy}
                className="text-xs text-[var(--text-secondary)] hover:text-cyan-400 font-mono flex items-center gap-2 bg-[var(--surface-elevated)] px-3 py-1.5 rounded-lg border border-[var(--sidebar-border)] transition-all"
              >
                <code>{walletAddress}</code>
                <span className="text-[10px] text-[var(--text-muted)]">{copied ? "[ COPIED! ]" : "[ 📋 ]"}</span>
              </button>
            </div>

            <div className="text-[9px] text-[var(--text-muted)] space-y-0.5 font-mono text-left sm:text-right">
              <div>VAULT STATUS: <span className="text-emerald-400">ENCRYPTED</span></div>
              <div>SECURITY NODE: <span className="text-purple-400">HYPER-SHIELD V4</span></div>
            </div>
          </div>
        </div>

        {/* دکمه‌های تاکتیکال شارژ و برداشت در کنار کارت اصلی (گرید ۴) */}
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
          <button className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 font-black text-xs tracking-widest flex flex-col justify-center items-center gap-2 hover:bg-cyan-500/20 transition-all shadow-lg group">
            <span className="text-xl group-hover:scale-110 transition-transform">📥</span>
            <span>RECEIPT SYNC</span>
          </button>
          <button className="p-4 rounded-xl bg-[var(--surface-elevated)] border border-[var(--sidebar-border)] text-[var(--text-secondary)] font-black text-xs tracking-widest flex flex-col justify-center items-center gap-2 hover:text-[var(--text-primary)] hover:border-[var(--card-border)] transition-all shadow-lg group">
            <span className="text-xl group-hover:scale-110 transition-transform">📤</span>
            <span>DISPATCH ASSET</span>
          </button>
        </div>

      </div>

      {/* 📂 ۲. ASSETS INVENTORY BOARD (لیست موجودی ارزها) */}
      <div className="p-5 rounded-2xl bg-[var(--bg-panel)] border border-[var(--sidebar-border)] shadow-xl space-y-4">
        <div className="flex justify-between items-center border-b border-[var(--sidebar-border)] pb-3">
          <h3 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
            ◈ Segmented Node Assets
          </h3>
          <span className="text-[9px] text-[var(--text-muted)]">AUTHENTICATED LEDGER FEEDS</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead>
              <tr className="text-[var(--text-muted)] text-[10px] tracking-wider uppercase border-b border-[var(--sidebar-border)] pb-2">
                <th className="pb-3 font-medium">Crypt Asset</th>
                <th className="pb-3 font-medium">Network Node</th>
                <th className="pb-3 font-medium">Current Allocation</th>
                <th className="pb-3 font-medium">Fiat Valuation</th>
                <th className="pb-3 font-medium text-right">Actions Matrix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/30">
              {cryptoBalances.map((coin, index) => (
                <tr key={index} className="hover:bg-[var(--table-header)] transition-colors group">
                  {/* اطلاعات کوین */}
                  <td className="py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-[var(--surface-input)] border border-[var(--card-border)] flex items-center justify-center font-bold text-[10px] text-[var(--text-secondary)] group-hover:border-cyan-400/30 transition-colors">
                        {coin.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <span className="font-bold text-[var(--text-primary)] block tracking-wide">{coin.symbol}</span>
                        <span className="text-[10px] text-[var(--text-muted)]">{coin.name}</span>
                      </div>
                    </div>
                  </td>

                  {/* وضعیت شبکه */}
                  <td className="py-4">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[var(--surface-input)] border border-[var(--sidebar-border)] text-[var(--text-secondary)]">
                      {coin.network}
                    </span>
                  </td>

                  {/* مقدار موجودی ارز */}
                  <td className="py-4 font-mono font-bold text-[var(--text-body)]">
                    {coin.amount} <span className="text-[10px] text-[var(--text-muted)] font-normal">{coin.symbol}</span>
                  </td>

                  {/* ارزش کل بر حسب دلار */}
                  <td className="py-4 text-[var(--text-secondary)] font-mono">
                    ${coin.value}
                  </td>

                  {/* دکمه‌های عملیات سریع */}
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-1.5 text-[10px]">
                      <button className="px-2.5 py-1 rounded bg-[var(--surface-input)] border border-[var(--sidebar-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--card-border)] transition-colors">
                        Swap
                      </button>
                      <button className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition-colors">
                        History
                      </button>
                    </div>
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