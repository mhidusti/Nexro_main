"use client";

import { motion } from "framer-motion";

export default function Signup() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <h1 className="text-xl text-white tracking-wide">Create account</h1>
      <p className="text-white/40 text-sm">Start your Nexora journey</p>

      <input
        placeholder="Username"
        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400/40"
      />

      <input
        placeholder="Email"
        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400/40"
      />

      <input
        placeholder="Password"
        type="password"
        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400/40"
      />

      <button className="w-full p-3 rounded-lg bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-400/30 text-cyan-200 hover:shadow-[0_0_30px_rgba(0,200,255,0.25)] transition">
        Create account
      </button>
    </motion.div>
  );
}