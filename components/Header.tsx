"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuItems = [
    { name: "Market", href: "/market", id: "market", live: true },
    { name: "Dashboard", href: "/dashboard", id: "dashboard" },
    { name: "Swap", href: "/dashboard/swap", id: "swap" }, // آدرس به ساب‌فولدر داشبورد متصل شد
    { name: "Docs", href: "/docs", id: "docs" },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] flex justify-center px-4 md:px-16 py-5"
    >
      <div
        className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-full relative overflow-hidden transition-all duration-500 ${
          scrolled
            ? "bg-[#020a10]/80 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,243,255,0.12)]"
            : "bg-white/[0.03] backdrop-blur-md"
        }`}
      >
        {/* Glow border */}
        <div
          className="absolute inset-0 rounded-full p-[1px] pointer-events-none"
          style={{
            background:
              "linear-gradient(120deg, rgba(34,211,238,0.4), rgba(59,130,246,0.2), rgba(34,211,238,0.4))",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "exclude",
          }}
        />

        {/* LOGO */}
        <div className="flex items-center gap-3 z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)] animate-pulse" />
            <span className="text-white tracking-[10px] text-sm font-light cursor-pointer">
              NEXORA
            </span>
          </Link>
        </div>

        {/* NAV */}
        <nav className="hidden md:flex items-center gap-1 z-10">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative px-4 py-2 text-sm rounded-full transition-all block ${
                  isActive ? "text-cyan-300" : "text-cyan-100/60 hover:text-white"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {item.name}
                  {item.live && (
                    <span className="text-[10px] px-2 py-[2px] rounded-full bg-green-500/20 text-green-300">
                      LIVE
                    </span>
                  )}
                </span>

                <AnimatePresence>
                  {(hoveredIndex === index || isActive) && (
                    <motion.div
                      layoutId="navHoverGlow"
                      className="absolute inset-0 rounded-full bg-cyan-500/10 border border-cyan-400/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3 z-10">
          <Link
            href="/auth"
            className="px-4 py-2 text-sm text-white/70 hover:text-white transition"
          >
            Login
          </Link>
          <Link
            href="/auth"
            className="px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-200 text-sm hover:bg-cyan-500/20 hover:scale-[1.03] transition"
          >
            Connect Wallet
          </Link>
        </div>
      </div>
    </motion.header>
  );
}