"use client";

import { motion } from "framer-motion";
import { useState } from "react";

// دیتای ماک آرشیو جامع تاریخچه معاملات انجام شده (Trade History)
const tradeHistory = [
  { id: "TRD-4412", pair: "ETH/USDT", type: "MARKET BUY", price: "$3,390.10", amount: "0.500 ETH", total: "$1,695.05", fee: "1.69 USDT", date: "2026-07-08 16:40", status: "Filled" },
  { id: "TRD-4390", pair: "BTC/USDT", type: "LIMIT SELL", price: "$95,200.00", amount: "0.020 BTC", total: "$1,904.00", fee: "1.90 USDT", date: "2026-07-07 13:11", status: "Filled" },
  { id: "TRD-4102", pair: "SOL/USDT", type: "LIMIT BUY", price: "$172.50", amount: "10.00 SOL", total: "$1,725.00", fee: "1.72 USDT", date: "2026-07-05 10:02", status: "Canceled" },
  { id: "TRD-3981", pair: "TON/USDT", type: "MARKET SELL", price: "$7.21", amount: "120.00 TON", total: "$865.20", fee: "0.86 USDT", date: "2026-06-28 22:15", status: "Filled" },
];

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // فیلتر آرشیو بر اساس جفت‌ارز سرچ شده
  const filteredHistory = tradeHistory.filter((item) =>
    item.pair.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      
      {/* هدر بخش تاریخچه معاملات */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-wide text-[var(--text-primary)]">Execution Ledger</h1>
          <p className="text-sm text-[var(--text-faint)] mt-1">A comprehensive cryptographic archive of your filled, cleared, and closed trading positions.</p>
        </div>

        {/* فیلد سرچ برای فیلتر جفت‌ارزها در تاریخچه */}
        <div className="relative w-full sm:w-60">
          <input 
            type="text" 
            placeholder="Filter by pair (e.g. BTC)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-[var(--surface-glass)] border border-[var(--card-border)] text-[var(--text-primary)] outline-none focus:border-cyan-400/30 transition-all font-mono"
          />
          <span className="absolute left-3 top-2.5 text-xs text-[var(--text-primary)]/30">🔍</span>
        </div>
      </div>

      {/* جدول آرشیو دیتای تراکنش‌ها */}
      <div className="p-6 rounded-3xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-muted)] text-xs text-[var(--text-primary)]/40 uppercase tracking-wider font-mono">
                <th className="pb-3 pl-2">Execution Date</th>
                <th className="pb-3">Market Pair</th>
                <th className="pb-3">Action Type</th>
                <th className="pb-3 text-right">Execution Price</th>
                <th className="pb-3 text-right">Filled Amt</th>
                <th className="pb-3 text-right">Total Vol</th>
                <th className="pb-3 text-right">Trading Fee</th>
                <th className="pb-3 text-right pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--divider)] text-sm font-mono">
              {filteredHistory.map((history) => (
                <tr key={history.id} className="hover:bg-[var(--table-header)] transition-colors group">
                  <td className="py-4 pl-2 text-xs text-[var(--text-primary)]/50">{history.date}</td>
                  <td className="py-4 font-sans font-bold text-[var(--text-primary)] group-hover:text-cyan-300 transition-colors">
                    {history.pair}
                  </td>
                  <td className="py-4">
                    <span className={`text-[10px] font-black ${history.type.includes("BUY") ? "text-emerald-400" : "text-red-400"}`}>
                      {history.type}
                    </span>
                  </td>
                  <td className="py-4 text-right text-[var(--text-primary)]/80">{history.price}</td>
                  <td className="py-4 text-right text-[var(--text-primary)]/80">{history.amount}</td>
                  <td className="py-4 text-right text-[var(--text-primary)] font-semibold">{history.total}</td>
                  <td className="py-4 text-right text-[var(--text-primary)]/40">{history.fee}</td>
                  <td className="py-4 text-right pr-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      history.status === "Filled" ? "bg-emerald-500/10 text-emerald-400" : "bg-[var(--surface-glass)] text-[var(--text-primary)]/30"
                    }`}>
                      {history.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-xs text-[var(--text-primary)]/20 font-sans">
                    No historical logs match your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}