"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const coins = [
  { name: "Bitcoin", symbol: "BTC", price: "68,420", change: "+2.4%" },
  { name: "Ethereum", symbol: "ETH", price: "3,520", change: "-1.1%" },
  { name: "Solana", symbol: "SOL", price: "142", change: "+4.8%" },
  { name: "BNB", symbol: "BNB", price: "580", change: "+0.9%" },
];

function MiniChart() {
  return (
    <svg viewBox="0 0 100 30" className="w-full h-10">
      <polyline
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        points="0,20 10,18 20,22 30,10 40,15 50,8 60,12 70,6 80,10 90,5 100,8"
      />
    </svg>
  );
}

export default function CryptoMarket() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="w-full bg-[var(--card-bg)] border border-cyan-400/10 rounded-2xl p-4 backdrop-blur-xl">

      {/* header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[var(--text-primary)] text-sm tracking-widest">MARKET</h2>
        <span className="text-cyan-300 text-xs">Live Prices</span>
      </div>

      {/* list */}
      <div className="space-y-2">
        {coins.map((coin, i) => (
          <motion.div
            key={coin.symbol}
            onClick={() => setSelected(i)}
            whileHover={{ scale: 1.02 }}
            className={`p-3 rounded-xl cursor-pointer border transition
              ${
                selected === i
                  ? "bg-cyan-500/10 border-cyan-400/30"
                  : "bg-[var(--card-bg)] border-[var(--border-muted)]"
              }`}
          >
            <div className="flex items-center justify-between">

              <div>
                <div className="text-[var(--text-primary)] text-sm">{coin.name}</div>
                <div className="text-[var(--text-primary)]/40 text-xs">{coin.symbol}</div>
              </div>

              <div className="text-right">
                <div className="text-[var(--text-primary)] text-sm">${coin.price}</div>
                <div
                  className={`text-xs ${
                    coin.change.startsWith("+")
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {coin.change}
                </div>
              </div>
            </div>

            {/* mini chart */}
            <div className="mt-2 opacity-80">
              <MiniChart />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}