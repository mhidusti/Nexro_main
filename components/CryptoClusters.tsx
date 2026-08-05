"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const coins = ["btc","eth","sol","bnb","xrp","ada","doge","ton","avax"];

const basePoints = [
  { x: 20, y: 25 },
  { x: 60, y: 30 },
  { x: 40, y: 70 },
  { x: 75, y: 60 },
  { x: 25, y: 80 },
  { x: 55, y: 85 },
  { x: 80, y: 25 },
  { x: 10, y: 55 },
  { x: 85, y: 45 },
];

// pseudo random ثابت (بدون hydration error)
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function CryptoClusters() {
  const particles = useMemo(() => {
    return basePoints.map((p, i) => {
      const seed = i + 1;

      return {
        id: i,
        coin: coins[i % coins.length],

        x: p.x + (seededRandom(seed) * 10 - 5),
        y: p.y + (seededRandom(seed + 1) * 10 - 5),

        size: 60 + seededRandom(seed + 2) * 30,
        delay: seededRandom(seed + 3),
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--surface-input)]">

      {particles.map((p) => (
        <motion.img
          key={p.id}
          src={`/${p.coin}.svg`}
          className="absolute mix-blend-screen opacity-70"
          style={{
            width: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: "translate(-50%, -50%)",
            filter: "drop-shadow(0 0 12px rgba(0,180,255,0.35))",
          }}
          animate={{
            y: [0, -10, 0],
            x: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}