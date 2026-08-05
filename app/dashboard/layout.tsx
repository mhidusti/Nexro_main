"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// آیتم‌های سایدبار به سبک ترمینال‌های فضایی بایننس پرو
const menuItems = [
  { title: "Dashboard", icon: "⌂", path: "/dashboard" },
  { title: "Markets", icon: "◈", path: "/dashboard/markets" },
  { title: "Trade", icon: "↗", path: "/dashboard/trade" },
  { title: "Wallet", icon: "◫", path: "/dashboard/wallet" },
  { title: "Portfolio", icon: "◉", path: "/dashboard/portfolio" },
  { title: "Profile", icon: "◉", path: "/dashboard/profile" },
  { type: "divider" },
  { title: "Settings", icon: "⚙", path: "/dashboard/security" }, // هدایت به بخش سکیوریتی و تنظیمات
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // سایدبار شیشه‌ای فوق‌العاده باریک و فیوچریستیک (Sci-Fi Command Sidebar)
  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-4 font-mono">
      <div className="space-y-8">
        {/* لوگو برند با افکت Core Reactor */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-b from-cyan-400 to-blue-600 flex items-center justify-center font-black text-xs text-black shadow-[0_0_20px_rgba(34,211,238,0.4)]">
            N
          </div>
          <span className="text-sm font-bold tracking-[4px] bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-white">
            NEXORA
          </span>
        </div>

        {/* منوی ناوبری کامند سنتر */}
        <nav className="space-y-1">
          {menuItems.map((item, index) => {
            if (item.type === "divider") {
              return <div key={index} className="h-px bg-cyan-500/10 my-4 mx-2 relative overflow-hidden after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-cyan-500/20 after:to-transparent" />;
            }

            const isActive = pathname === item.path;
            return (
              <Link key={item.path} href={item.path!}>
                <span className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-300 group ${
                  isActive ? "text-cyan-400 font-bold" : "text-[var(--text-muted)] hover:text-[var(--text-body)]"
                }`}>
                  {/* انیمیشن اوربیتال بک‌گراند آیتم اکتیو */}
                  {isActive && (
                    <motion.div
                      layoutId="commandActiveMenu"
                      className="absolute inset-0 bg-cyan-950/20 border-l-2 border-cyan-400/80 bg-gradient-to-r from-cyan-500/[0.04] to-transparent"
                      transition={{ type: "spring", stiffness: 380, damping: 35 }}
                    />
                  )}
                  
                  {/* آیکون‌های متنی به سبک ترمینال بلومبرگ/بایننس */}
                  <span className={`text-sm relative z-10 transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-cyan-400" : "text-[var(--text-secondary)]"}`}>
                    {item.icon}
                  </span>
                  <span className="relative z-10 tracking-wide">{item.title}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* بخش خروج پایینی سایدبار */}
      <div className="border-t border-[var(--sidebar-border)] pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-xs text-[var(--text-muted)] hover:text-red-400 transition-colors rounded-lg hover:bg-red-950/10">
          <span className="text-sm">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--dashboard-bg)] text-[var(--text-body)] flex relative overflow-hidden font-mono antialiased selection:bg-cyan-500/20 selection:text-cyan-300 theme-transition">
      
      {/* 🌌 دکوراسیون ستاره‌ای و کهکشانی پس‌زمینه (Ultra Galaxy CryptoDust) */}
      <div className="absolute top-[5%] left-[15%] w-[500px] h-[500px] bg-cyan-500/[0.02] blur-[150px] rounded-full pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] bg-purple-600/[0.02] blur-[180px] rounded-full pointer-events-none" />

      {/* CryptoDust Particles (ستاره‌های محو و فضاگونه) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* المان‌های دست‌ساز ✦ برای حس عمیق کهکشانی */}
      <div className="absolute top-[12%] right-[25%] text-[var(--text-muted)] text-[10px] select-none pointer-events-none animate-pulse">✦</div>
      <div className="absolute bottom-[30%] left-[20%] text-[var(--text-muted)] text-xs select-none pointer-events-none">✧</div>
      <div className="absolute top-[45%] left-[8%] text-[var(--text-muted)] text-sm select-none pointer-events-none">✦</div>

      {/* دکمه ناوبری موبایل در بالاترین سطح تفکیک */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 p-3 rounded-full bg-[var(--surface-floating)] border border-[var(--card-border)] text-cyan-400 text-sm hover:bg-[var(--surface-glass-hover)] z-50 backdrop-blur-md shadow-xl"
      >
        ☰
      </button>

      {/* ۱. سایدبار شیشه‌ایِ فوق‌العاده باریک کریستالی (Sidebar) */}
      <aside className="hidden lg:block w-56 border-r border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] h-[calc(100vh-5rem)] sticky top-20 z-30 backdrop-blur-xl">
        <SidebarContent />
      </aside>

      {/* ۲. کامند سنتر و بخش اصلی رندر محتوا */}
      <div className="flex-1 flex flex-col min-w-0 min-h-[calc(100vh-5rem)]">
        {/* کانتینر بارگذاری صفحات فرزند (مثل چارت‌ها، اوردربوک و فایروال امنیت) */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto relative z-10">
          {children}
        </main>
      </div>

      {/* ۳. سایدبار موبایل کشویی با استایل کهکشانی یکسان */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-[var(--hero-bg)]/80 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 left-0 w-56 bg-[var(--dashboard-bg)] border-r border-[var(--sidebar-border)] z-50 lg:hidden shadow-2xl"
            >
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-5 right-4 p-1.5 text-[var(--text-muted)] hover:text-[var(--text-body)] text-xs font-mono"
              >
                [X]
              </button>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}