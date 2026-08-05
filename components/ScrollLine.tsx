"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollLine() {
  const { scrollYProgress } = useScroll();

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="fixed right-6 md:right-10 top-[20%] h-[60vh] w-[2.5px] bg-[var(--surface-glass)] rounded-full z-50 pointer-events-none hidden lg:block overflow-hidden">
      
      {/* Progress Bar - طیف رنگی از سایان به آبی کاربنی */}
      <motion.div
        className="absolute top-0 w-full bg-gradient-to-b from-[#67e8f9] via-[#06b6d4] to-[#3b82f6] rounded-full origin-top shadow-[0_0_15px_#06b6d4]"
        style={{ scaleY, height: "100%" }}
      />

      {/* Intense Glow Layer - هاله درخشش آبی ملایم پشت نوار */}
      <motion.div
        className="absolute top-0 w-full bg-[#06b6d4] rounded-full origin-top blur-xl opacity-50"
        style={{ scaleY, height: "100%" }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
    </div>
  );
}