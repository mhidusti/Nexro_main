"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";

export default function AuthPortalCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-200, 200], [12, -12]);
  const rotateY = useTransform(x, [-200, 200], [-12, 12]);

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-[430px]"
    >
      {/* aura */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 blur-3xl scale-110" />

      {/* glass portal */}
      <div className="relative p-6 rounded-2xl border border-cyan-400/20 bg-[var(--card-bg)] backdrop-blur-3xl shadow-[0_0_120px_rgba(0,200,255,0.15)]">
        {children}
      </div>
    </motion.div>
  );
}