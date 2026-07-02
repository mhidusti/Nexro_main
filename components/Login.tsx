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
      <h1 className="text-xl text-white tracking-wide">Welcome back</h1>
      <p className="text-white/40 text-sm">Login to Nexora dashboard</p>

      <input
        placeholder="Email"
        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400/40"
      />

      <input
        placeholder="Password"
        type="password"
        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400/40"
      />

      <button className="w-full p-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 text-cyan-200 hover:shadow-[0_0_30px_rgba(0,200,255,0.25)] transition">
        Login
      </button>

      {/* 🔥 Forgot Password Link */}
      <div className="text-right">
        <button
          type="button"
          className="text-xs text-cyan-300/60 hover:text-cyan-300 transition"
          onClick={() => {
            console.log("forgot password clicked");
          }}
        >
          Forgot password?
        </button>
      </div>
    </motion.div>
  );
}