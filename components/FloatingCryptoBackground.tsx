"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const coinList = [
  "btc",
  "eth",
  "sol",
  "bnb",
  "xrp",
  "ada",
  "doge",
  "ton",
  "avax",
];

type Coin = {
  id: number;
  src: string;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

export default function FloatingCryptoBackground() {
  const [coins, setCoins] = useState<Coin[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 80 }).map((_, i) => {
      const coin = coinList[i % coinList.length];

      return {
        id: i,
        src: `/${coin}.svg`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 25 + Math.random() * 60,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 2,
      };
    });

    setCoins(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--surface-input)] pointer-events-none">

      {/* glow */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,rgba(0,180,255,0.08),transparent_60%)]" />

      {/* coins */}
      {coins.map((c) => (
        <motion.img
          key={c.id}
          src={c.src}
          alt="crypto"
          className="absolute mix-blend-screen"
          style={{
            width: c.size,
            left: `${c.x}%`,
            top: `${c.y}%`,
            transform: "translate(-50%, -50%)",
            filter: "drop-shadow(0 0 12px rgba(0,180,255,0.25))",
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: 0.7,
            y: [0, -15, 0],
            x: [0, 8, -8, 0],
          }}
          transition={{
            duration: c.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: c.delay,
          }}
        />
      ))}
    </div>
  );
}