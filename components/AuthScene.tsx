"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function AuthScene({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const xPos = (e.clientX / window.innerWidth - 0.5) * 2;
      const yPos = (e.clientY / window.innerHeight - 0.5) * 2;

      x.set(xPos * 20);
      y.set(yPos * 20);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--hero-bg)] flex items-center justify-center">

      {/* 🌌 background glow layers */}
      <motion.div
        style={{ x: useTransform(x, (v) => v * 0.5), y: useTransform(y, (v) => v * 0.5) }}
        className="absolute w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full"
      />

      <motion.div
        style={{ x: useTransform(x, (v) => -v * 0.3), y: useTransform(y, (v) => -v * 0.3) }}
        className="absolute bottom-[-200px] right-[-200px] w-[700px] h-[700px] bg-blue-500/10 blur-[140px] rounded-full"
      />

      {/* floating grid */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* content layer */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}