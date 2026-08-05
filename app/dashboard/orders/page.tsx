"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const initialOpenOrders = [
  { id: "ORD-7721", pair: "BTC/USDT", type: "LIMIT BUY", price: "$94,100.00", amount: "0.050 BTC", filled: "0%", total: "$4,705.00", date: "2026-07-09 11:05" },
  { id: "ORD-7659", pair: "SOL/USDT", type: "LIMIT SELL", price: "$195.00", amount: "15.00 SOL", filled: "40%", total: "$2,925.00", date: "2026-07-09 09:14" },
];

export default function OpenOrdersPage() {
  const [openOrders, setOpenOrders] = useState(initialOpenOrders);

  const handleCancelOrder = (id: string) => {
    setOpenOrders(openOrders.filter(order => order.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-wide text-[var(--text-primary)]">Open Working Orders</h1>
        <p className="text-sm text-[var(--text-faint)] mt-1">Track active core market limit orders and live execution weights currently depth-buffered.</p>
      </div>

      <div className="p-6 rounded-3xl bg-[var(--bg-panel)] backdrop-blur-xl border border-[var(--border-muted)] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-muted)] text-xs text-[var(--text-primary)]/40 uppercase tracking-wider font-mono">
                <th className="pb-3 pl-2">Date / ID</th>
                <th className="pb-3">Market</th>
                <th className="pb-3">Type</th>
                <th className="pb-3 text-right">Target Price</th>
                <th className="pb-3 text-right">Amount</th>
                <th className="pb-3 text-right">Filled %</th>
                <th className="pb-3 text-right">Total</th>
                <th className="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--divider)] text-sm font-mono">
              <AnimatePresence mode="popLayout">
                {openOrders.map((order) => (
                  <motion.tr 
                    key={order.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="hover:bg-[var(--table-header)] transition-colors"
                  >
                    <td className="py-4 pl-2 text-left">
                      <div className="text-[var(--text-primary)] text-xs font-bold">{order.date}</div>
                      <div className="text-[10px] text-[var(--text-primary)]/30 mt-0.5">#{order.id}</div>
                    </td>
                    <td className="py-4 font-sans font-bold text-[var(--text-primary)]">{order.pair}</td>
                    <td className="py-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-black ${
                        order.type.includes("BUY") ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                      }`}>
                        {order.type}
                      </span>
                    </td>
                    <td className="py-4 text-right text-[var(--text-primary)]/80">{order.price}</td>
                    <td className="py-4 text-right text-[var(--text-primary)]/80">{order.amount}</td>
                    <td className="py-4 text-right text-cyan-300 font-bold">{order.filled}</td>
                    <td className="py-4 text-right text-[var(--text-primary)] font-semibold">{order.total}</td>
                    <td className="py-4 text-right pr-2">
                      <button 
                        onClick={() => handleCancelOrder(order.id)}
                        className="px-2.5 py-1 text-[10px] font-sans font-bold rounded-md bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                      >
                        Cancel ✕
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {openOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-xs text-[var(--text-primary)]/20 font-sans">
                    No active working orders found on the book ledger.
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