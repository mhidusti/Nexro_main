"use client";

import { useEffect, useState } from "react";

type Dust = {
  id: number;
  x: number;
  y: number;
  opacity: number;
};

export default function CryptoDust() {
  const [dust, setDust] = useState<Dust[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    setDust(generated);
  }, []);

  return (
    <>
      {dust.map((d) => (
        <div
          key={d.id}
          className="absolute w-[2px] h-[2px] bg-cyan-300/40 rounded-full"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            opacity: d.opacity,
          }}
        />
      ))}
    </>
  );
}