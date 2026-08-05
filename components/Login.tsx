"use client";

import { motion } from "framer-motion";

export default function Login() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <h1 className="text-xl text-[var(--text-primary)] tracking-wide">Welcome back</h1>
      <p className="text-[var(--text-primary)]/40 text-sm">Login to Nexora dashboard</p>

      <input
        placeholder="Email"
        className="w-full p-3 rounded-lg bg-[var(--surface-glass)] border border-[var(--card-border)] text-[var(--text-primary)] outline-none focus:border-cyan-400/40 transition-colors"
      />

      <input
        placeholder="Password"
        type="password"
        className="w-full p-3 rounded-lg bg-[var(--surface-glass)] border border-[var(--card-border)] text-[var(--text-primary)] outline-none focus:border-cyan-400/40 transition-colors"
      />

      <button className="w-full p-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 text-cyan-200 hover:shadow-[0_0_30px_rgba(0,200,255,0.25)] transition duration-300">
        Login
      </button>

      <div className="text-right">
        <button
          type="button"
          className="text-xs text-cyan-300/60 hover:text-cyan-300 transition"
          onClick={() => console.log("forgot password clicked")}
        >
          Forgot password?
        </button>
      </div>

      {/* ──────── جداکننده مدرن ──────── */}
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-[var(--border-muted)]"></div>
        <span className="flex-shrink mx-4 text-[var(--text-primary)]/20 text-xs tracking-widest font-medium">OR</span>
        <div className="flex-grow border-t border-[var(--border-muted)]"></div>
      </div>

      {/* دکمه‌های ورود شخص ثالث */}
      <div className="space-y-2.5">
        <button 
          onClick={() => console.log("Google OAuth integration point")}
          className="w-full p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-muted)] text-[var(--text-primary)]/80 hover:text-[var(--text-primary)] hover:bg-[var(--table-row-hover)] hover:border-[var(--card-border)] flex items-center justify-center gap-3 transition-all duration-200 text-sm font-medium"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11C18.436 2.01 15.6 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.745-.078-1.32-.176-1.714H12.24z"/>
          </svg>
          Continue with Google
        </button>

        <button 
          onClick={() => console.log("Apple OAuth integration point")}
          className="w-full p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-muted)] text-[var(--text-primary)]/80 hover:text-[var(--text-primary)] hover:bg-[var(--table-row-hover)] hover:border-[var(--card-border)] flex items-center justify-center gap-3 transition-all duration-200 text-sm font-medium"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.64.74-1.2 1.88-1.05 3 .1.04 2.34.13 3-.44z"/>
          </svg>
          Continue with Apple
        </button>
      </div>
    </motion.div>
  );
}