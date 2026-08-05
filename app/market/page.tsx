"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Coin = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume: number;
  marketCap: number;
  sparkline: number[];
};

const formatNumber = (num: number, prefix = "$") => {
  if (num >= 1e12) return `${prefix}${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `${prefix}${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `${prefix}${(num / 1e6).toFixed(2)}M`;
  return `${prefix}${num.toLocaleString()}`;
};

// تابع هوشمند برای فرمت دقیق قیمت‌ها (حتی میم‌کوین‌های با صفر زیاد)
const formatPrice = (price: number) => {
  if (price === 0) return "$0.00";
  if (price >= 1) {
    return "$" + price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  // برای ارزهای زیر ۱ دلار، تا زمانی که به عدد غیر صفر برسیم اعشار نشان می‌دهد
  const decimals = Math.max(2, -Math.floor(Math.log10(price)) + 2);
  return "$" + price.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
};

function Sparkline({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = max === min ? 15 : 30 - ((v - min) / (max - min)) * 30;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 30" className="w-24 h-8">
      <polyline
        fill="none"
        stroke={isPositive ? "#22c55e" : "#ef4444"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export default function UltraGalaxyMarket() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All Assets");
  const [visibleCount, setVisibleCount] = useState(10); // کنترل تعداد ردیف‌های نمایشی

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true&price_change_percentage=24h"
        );
        const data = await res.json();
        const formatted: Coin[] = data.slice(0, 50).map((c: any) => ({
          id: c.id,
          name: c.name,
          symbol: c.symbol.toUpperCase(),
          image: c.image,
          price: c.current_price,
          change24h: c.price_change_percentage_24h,
          high24h: c.high_24h || c.current_price * 1.02,
          low24h: c.low_24h || c.current_price * 0.98,
          volume: c.total_volume,
          marketCap: c.market_cap,
          sparkline: c.sparkline_in_7d?.price?.slice(-24) || [],
        }));
        setCoins(formatted);
      } catch (err) {
        console.error("Error fetching data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, []);

  // سورت کاملاً ایمن و بدون باگ دابل-ترید
  const filteredCoins = useMemo(() => {
    const baseCoins = [...coins];
    if (filter === "Top Gainers") {
      return baseCoins.filter((c) => c.change24h > 0).sort((a, b) => b.change24h - a.change24h);
    }
    if (filter === "Top Losers") {
      return baseCoins.filter((c) => c.change24h < 0).sort((a, b) => a.change24h - b.change24h);
    }
    return baseCoins;
  }, [coins, filter]);

  // برش زدن آرایه بر اساس دکمه لود مور
  const displayedCoins = useMemo(() => {
    return filteredCoins.slice(0, visibleCount);
  }, [filteredCoins, visibleCount]);

  const topCoinsSidebar = useMemo(() => coins.slice(0, 3), [coins]);
  const tabs = ["All Assets", "Top Gainers", "Top Losers", "Favorites"];

  // ریست کردن تعداد لود مور وقتی تب عوض میشه
  const handleTabChange = (tab: string) => {
    setFilter(tab);
    setVisibleCount(10);
  };

  return (
    <div className="min-h-screen bg-[var(--surface-input)] text-[var(--text-primary)] px-4 md:px-8 pt-24 pb-12 relative overflow-hidden font-sans selection:bg-cyan-500/30 theme-transition">
      
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-20 left-2/3 w-[500px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-[var(--border-muted)] pb-8">
          <div>
            <h1 className="text-3xl font-black tracking-[6px] bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400">
              ULTRA GALAXY MARKET
            </h1>
            <p className="text-[var(--text-primary)]/40 text-sm mt-1 font-medium">
              Explore 200+ digital assets with real-time quantum data layers.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 w-full lg:w-auto">
            {[
              { label: "BTC Dominance", value: "52.4%", change: "+0.4%" },
              { label: "Market Cap", value: "$2.4T", change: "+2.1%" },
              { label: "24h Volume", value: "$89B", change: "-4.7%" },
            ].map((stat, i) => (
              <div key={i} className="flex-1 min-w-[140px] bg-[var(--card-bg)] border border-[var(--border-muted)] rounded-2xl p-4 backdrop-blur-xl">
                <p className="text-xs text-[var(--text-primary)]/40 font-medium mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold font-mono">{stat.value}</span>
                  <span className={`text-[10px] font-mono ${stat.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-[var(--border-muted)] pb-px overflow-x-auto no-scrollbar">
          <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-md mr-2 whitespace-nowrap">🔥 Trending</span>
          {tabs.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive ? "text-cyan-300" : "text-[var(--text-primary)]/40 hover:text-[var(--text-primary)]/70"
                }`}
              >
                {tab}
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl border border-[var(--border-muted)] bg-gradient-to-b from-[var(--card-bg)] to-transparent backdrop-blur-3xl shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse min-w-[700px]">
                  <thead className="text-[var(--text-primary)]/30 text-xs uppercase tracking-wider border-b border-[var(--border-muted)] bg-[var(--table-header)]">
                    <tr>
                      <th className="p-4 font-semibold">Coin</th>
                      <th className="p-4 font-semibold">Last Price</th>
                      <th className="p-4 font-semibold">24h Change</th>
                      <th className="p-4 font-semibold">24h High</th>
                      <th className="p-4 font-semibold">24h Low</th>
                      <th className="p-4 font-semibold">Volume</th>
                      <th className="p-4 font-semibold text-center">Chart</th>
                      <th className="p-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/[0.02]">
                    {loading ? (
                      <tr>
                        <td colSpan={8} className="p-12 text-center text-[var(--text-primary)]/20 text-xs animate-pulse">
                          Connecting to decentralized data layer...
                        </td>
                      </tr>
                    ) : (
                      <AnimatePresence mode="popLayout">
                        {displayedCoins.map((c, i) => {
                          const isPositive = c.change24h >= 0;
                          return (
                            <motion.tr
                              key={c.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ delay: Math.min(i * 0.02, 0.2) }}
                              className="group hover:bg-[var(--table-row-hover)] hover:shadow-[0_0_25px_rgba(34,211,238,0.08)] transition-all duration-300"
                            >
                              <td className="p-4 flex items-center gap-3">
                                <div className="w-9 h-9 bg-[var(--surface-glass)] p-1 rounded-xl border border-[var(--card-border)] flex items-center justify-center group-hover:border-cyan-500/30 transition-colors">
                                  <img src={c.image} alt={c.name} className="w-full h-full rounded-lg" />
                                </div>
                                <div>
                                  <div className="text-[var(--text-primary)] font-semibold transition-colors group-hover:text-cyan-300">{c.name}</div>
                                  <div className="text-[var(--text-primary)]/40 text-xs font-mono">{c.symbol}</div>
                                </div>
                              </td>

                              <td className="p-4 font-mono font-bold text-[var(--text-primary)] text-[14px]">
                                {formatPrice(c.price)}
                              </td>

                              <td className={`p-4 font-mono text-xs font-bold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                                {isPositive ? "▲" : "▼"} {Math.abs(c.change24h).toFixed(2)}%
                              </td>

                              <td className="p-4 font-mono text-xs text-[var(--text-primary)]/60">
                                {formatPrice(c.high24h)}
                              </td>
                              <td className="p-4 font-mono text-xs text-[var(--text-primary)]/60">
                                {formatPrice(c.low24h)}
                              </td>

                              <td className="p-4 text-[var(--text-primary)]/50 font-mono text-xs">
                                {formatNumber(c.volume)}
                              </td>

                              <td className="p-4 text-center">
                                <div className="inline-block opacity-80 group-hover:opacity-100 transition-opacity">
                                  <Sparkline data={c.sparkline} isPositive={isPositive} />
                                </div>
                              </td>

                              <td className="p-4 text-right">
                                <button className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 opacity-80 group-hover:opacity-100 group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-purple-500 group-hover:text-[var(--text-primary)] group-hover:border-transparent transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0)] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                                  Trade
                                </button>
                              </td>
                            </motion.tr>
                          );
                        })}
                      </AnimatePresence>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* دکمه لود مور هوشمند */}
            {!loading && filteredCoins.length > visibleCount && (
              <div className="text-center pt-2">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 10)}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-cyan-500/30 hover:bg-[var(--surface-glass-hover)] transition-all text-[var(--text-primary)]/70 hover:text-cyan-300"
                >
                  Load More Assets
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--border-muted)] bg-gradient-to-b from-[var(--card-bg)] to-transparent p-5 backdrop-blur-3xl shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-purple-500/20 blur-2xl rounded-full" />
              
              <h3 className="text-sm font-black tracking-wider text-purple-300 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                TOP BLUE-CHIPS
              </h3>

              <div className="space-y-3">
                {loading ? (
                  <div className="text-xs text-[var(--text-primary)]/20 p-4 text-center">Loading hot assets...</div>
                ) : (
                  topCoinsSidebar.map((coin) => (
                    <div key={coin.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--card-bg)] border border-[var(--border-muted)] hover:border-purple-500/20 transition-all">
                      <div className="flex items-center gap-2.5">
                        <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                        <div>
                          <div className="text-xs font-bold">{coin.symbol}</div>
                          <div className="text-[10px] text-[var(--text-primary)]/40">{coin.name}</div>
                        </div>
                      </div>
                      <div className="text-right font-mono">
                        <div className="text-xs font-semibold">{formatPrice(coin.price)}</div>
                        <div className={`text-[10px] ${coin.change24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                          {coin.change24h >= 0 ? "+" : ""}{coin.change24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-muted)] bg-gradient-to-br from-cyan-500/5 to-purple-500/5 p-5 backdrop-blur-3xl text-center relative group">
              <p className="text-xs text-cyan-300 font-bold mb-1">Galaxy Analytics Pro</p>
              <p className="text-[11px] text-[var(--text-primary)]/50 leading-relaxed">Upgrade to unlock real-time orderbooks and AI whale alerts.</p>
              <button className="w-full mt-3 py-2 bg-[var(--surface-glass)] group-hover:bg-[var(--surface-glass-hover)] rounded-xl text-xs font-bold transition-all border border-[var(--card-border)]">
                Unlock Premium
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}