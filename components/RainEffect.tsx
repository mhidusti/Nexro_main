"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface RainDrop {
  id: number;
  left: number;
  delay: number;
  duration: number;
  height: number;
  opacity: number;
}

export default function RainEffect() {
  const [drops, setDrops] = useState<RainDrop[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * -12,
      duration: Math.random() * 1.6 + 1.1,
      height: Math.random() * 55 + 65,
      opacity: Math.random() * 0.55 + 0.35,
    }));
    setDrops(generated);
  }, []);

  // Split text for letter animation
  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 60, rotateX: -25 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.8 + i * 0.025,
          ease: [0.23, 1, 0.32, 1],
        }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ));
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--hero-bg)] z-0">
      {/* Background Dark Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-bg)] via-[var(--overlay-scrim)] to-[var(--hero-bg)] z-0" />

      {/* Rain Drops */}
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute w-[1.5px] bg-gradient-to-b from-transparent via-[#67e8f9] to-transparent z-10"
          style={{ left: `${drop.left}%`, height: `${drop.height}vh` }}
          initial={{ y: "-120%", opacity: 0 }}
          animate={{ y: "120%", opacity: [0, drop.opacity, 0] }}
          transition={{
            duration: drop.duration,
            repeat: Infinity,
            delay: drop.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Neon Glow Rain */}
      {drops.slice(0, 28).map((drop, i) => (
        <motion.div
          key={`glow-${i}`}
          className="absolute w-[4px] bg-[#67e8f9] blur-[3px] z-10"
          style={{ left: `${drop.left}%`, height: `${drop.height * 0.65}vh`, opacity: 0.25 }}
          initial={{ y: "-120%" }}
          animate={{ y: "120%" }}
          transition={{
            duration: drop.duration * 1.15,
            repeat: Infinity,
            delay: drop.delay - 0.35,
            ease: "linear",
          }}
        />
      ))}

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-30 pointer-events-auto select-none px-4">
        
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="font-mono text-xs tracking-[8px] text-[var(--text-secondary)] mb-6 uppercase font-bold"
        >
          ENTERING THE NEXT DIMENSION
        </motion.div>

        {/* THE FUTURE IS */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-5xl md:text-[88px] font-black tracking-[-3px] text-[#4a4d52] leading-none uppercase mb-1"
        >
          {splitText("THE FUTURE IS")}
        </motion.h2>

        {/* SUPERCONSCIOUS - با افکت‌های قوی */}
        <motion.h2
          className="relative text-6xl md:text-[112px] font-black tracking-[-4px] text-transparent bg-clip-text bg-gradient-to-b from-[#67e8f9] via-[#22d3ee] to-[#06b6d4] leading-none uppercase drop-shadow-[0_0_40px_#67e8f9]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.1, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Glow Pulse */}
          <motion.div
            className="absolute inset-0 bg-[#67e8f9] blur-3xl opacity-30 -z-10"
            animate={{
              opacity: [0.25, 0.45, 0.25],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{ duration: 3.5, repeat: Infinity }}
          />

          {splitText("SUPERCONSCIOUS")}

          {/* Glitch Effect */}
          <motion.div
            className="absolute inset-0 text-[#67e8f9] opacity-40 mix-blend-screen pointer-events-none"
            animate={{
              opacity: [0, 0.6, 0],
              x: [-2, 2, -1],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              repeatDelay: 4,
            }}
          >
            SUPERCONSCIOUS
          </motion.div>
        </motion.h2>

        {/* Neon Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 1.8, ease: "easeInOut" }}
          className="w-full max-w-[620px] h-[3px] mt-10 bg-gradient-to-r from-transparent via-[#67e8f9] to-transparent relative"
        >
          <div className="absolute inset-0 bg-[#67e8f9] blur-md" />
          <motion.div
            className="absolute inset-0 bg-white"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="mt-8 text-[var(--text-muted)] text-sm tracking-widest font-mono"
        >
          AWAKEN YOUR MIND • 2077
        </motion.p>
      </div>
    </div>
  );
}