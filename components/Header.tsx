"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // بستن منو هنگام تغییر مسیر (Route Change)
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const menuItems = [
    { name: "Market", href: "/market", id: "market", live: true },
    { name: "Dashboard", href: "/dashboard", id: "dashboard" },
    { name: "Swap", href: "/dashboard/swap", id: "swap" },
    { name: "Docs", href: "/docs", id: "docs" },
  ];

  const isDark = theme === "dark";

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] flex justify-center px-4 md:px-16 py-3 md:py-5 theme-transition"
    >
      <div
        className={`w-full max-w-7xl flex items-center justify-between px-4 md:px-6 py-3 rounded-full relative overflow-hidden transition-all duration-500 ${
          scrolled
            ? "bg-[var(--nav-bg)] backdrop-blur-2xl border border-[var(--nav-border)] shadow-lg"
            : "bg-[var(--nav-glass)] backdrop-blur-md border border-[var(--border-muted)]"
        }`}
      >
        {/* Glow border */}
        <div
          className="absolute inset-0 rounded-full p-[1px] pointer-events-none opacity-40"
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
          <Link href="/" className="flex items-center gap-2 md:gap-3">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)] animate-pulse" />
            <span className="text-[var(--text-primary)] tracking-[6px] md:tracking-[10px] text-xs md:text-sm font-light cursor-pointer">
              NEXORA
            </span>
          </Link>
        </div>

        {/* DESKTOP NAV */}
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
                  isActive
                    ? "text-cyan-400 font-medium"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {item.name}
                  {item.live && (
                    <span className="text-[10px] px-2 py-[2px] rounded-full bg-green-500/20 text-green-400 font-semibold">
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

        {/* ACTIONS & MOBILE MENU TOGGLE */}
        <div className="flex items-center gap-2 md:gap-3 z-10">
          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              title={`Switch to ${isDark ? "light" : "dark"} theme`}
              className="relative flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md transition-all duration-300 hover:bg-[var(--surface-glass-hover)] active:scale-95 cursor-pointer overflow-hidden"
            >
              <Sun
                className={`h-4 w-4 transition-all duration-300 ease-in-out ${
                  isDark
                    ? "rotate-90 scale-0 opacity-0 absolute"
                    : "rotate-0 scale-100 opacity-100 text-amber-500"
                }`}
              />
              <Moon
                className={`h-4 w-4 transition-all duration-300 ease-in-out ${
                  isDark
                    ? "rotate-0 scale-100 opacity-100 text-cyan-300"
                    : "-rotate-90 scale-0 opacity-0 absolute"
                }`}
              />
            </button>
          )}

          {/* Desktop Auth Actions */}
          <div className="hidden sm:flex items-center gap-2">
            <Link
              href="/auth"
              className="px-3 md:px-4 py-2 text-xs md:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
            >
              Login
            </Link>
            <Link
              href="/auth"
              className="px-4 md:px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-xs md:text-sm hover:bg-cyan-500/20 hover:scale-[1.03] transition whitespace-nowrap"
            >
              Connect Wallet
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--surface-glass)] text-[var(--text-primary)]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 bg-[var(--nav-bg)] backdrop-blur-2xl border border-[var(--nav-border)] rounded-3xl p-5 shadow-2xl flex flex-col gap-4 md:hidden z-50"
          >
            <nav className="flex flex-col gap-2">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm transition-all ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-400 font-medium border border-cyan-400/20"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-glass)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.live && (
                      <span className="text-[10px] px-2 py-[2px] rounded-full bg-green-500/20 text-green-400 font-semibold">
                        LIVE
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="h-[1px] bg-[var(--border-muted)] w-full my-1" />

            {/* Mobile Auth Actions */}
            <div className="flex flex-col gap-2">
              <Link
                href="/auth"
                className="w-full text-center py-2.5 text-sm rounded-full border border-cyan-400/20 bg-cyan-500/10 text-cyan-400 font-medium"
              >
                Connect Wallet
              </Link>
              <Link
                href="/auth"
                className="w-full text-center py-2 text-sm text-[var(--text-secondary)]"
              >
                Login
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}