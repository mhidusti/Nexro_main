"use client";

import { motion } from "framer-motion";

export default function AuthBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--auth-bg)]">
      
      {/* radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,200,255,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(0,120,255,0.12),transparent_45%)]" />

      {/* floating blobs */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute w-[400px] h-[400px] bg-cyan-500/10 blur-3xl rounded-full top-[-100px] left-[-100px]"
      />

      <motion.div
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
        className="absolute w-[500px] h-[500px] bg-blue-500/10 blur-3xl rounded-full bottom-[-150px] right-[-120px]"
      />

      {/* subtle stars */}
      <div className="absolute inset-0 opacity-20 bg-[url('/noise.png')]" />
    </div>
  );
}