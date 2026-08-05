"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import Login from "@/components/Login";
import Signup from "@/components/Signup";
import CryptoClusters from "@/components/CryptoClusters";
import CryptoDust from "@/components/CryptoDust";

type Mode = "login" | "signup";

export default function AuthPage() {
  const [mode, setMode] = useState<Mode>("login");
  const isLogin = mode === "login";

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--auth-bg)] theme-transition">

      {/* 🌌 Layer 1 - clusters (back) */}
      <div className="absolute inset-0 z-0">
        <CryptoClusters />
      </div>

      {/* 🌠 Layer 2 - dust (middle, lighter) */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-60">
        <CryptoDust />
      </div>

      {/* 🌑 vignette */}
      <div className="absolute inset-0 z-[2]" style={{ background: "radial-gradient(circle, transparent 40%, var(--vignette))" }} />

      {/* 💎 AUTH CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-[430px] p-6 rounded-2xl
                   bg-[var(--card-bg)] backdrop-blur-2xl
                   border border-cyan-400/10
                   shadow-[0_0_120px_rgba(0,180,255,0.18)]"
      >

        {/* toggle */}
        <div className="flex justify-between mb-6 text-sm">
          <button
            onClick={() => setMode("login")}
            className={isLogin ? "text-cyan-300" : "text-[var(--text-primary)]/40"}
          >
            Login
          </button>

          <button
            onClick={() => setMode("signup")}
            className={!isLogin ? "text-cyan-300" : "text-[var(--text-primary)]/40"}
          >
            Sign up
          </button>
        </div>

        {/* content */}
        <motion.div
          key={mode}
          initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          {isLogin ? <Login /> : <Signup />}
        </motion.div>

      </motion.div>
    </div>
  );
}