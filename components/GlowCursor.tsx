"use client";

import { useEffect, useState } from "react";

export default function GlowCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed pointer-events-none top-0 left-0 z-[9999]"
      style={{
        transform: `translate(${pos.x - 10}px, ${pos.y - 10}px)`,
      }}
    >
      <div className="w-5 h-5 rounded-full bg-cyan-400 blur-md opacity-60 shadow-[0_0_40px_rgba(0,200,255,0.8)]" />
    </div>
  );
}  