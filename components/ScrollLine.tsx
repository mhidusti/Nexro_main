"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollLine() {
  // گرفتن میزان درصد اسکرول کل صفحه (بین 0 تا 1)
  const { scrollYProgress } = useScroll();

  // نرم کردن حرکت خط برای جلوگیری از پرش و افزایش جذابیت بصری
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    // کانتینر اصلی: ثابت در سمت راست یا چپ صفحه (طبق سلیقه شما)
    <div className="fixed right-4 md:right-8 top-1/4 h-1/2 w-[2px] bg-white/[0.04] rounded-full z-50 pointer-events-none hidden sm:block">
      
      {/* خط متحرک اصلی با استایل نئونی و گرادیانت آبی */}
      <motion.div
        className="w-full bg-gradient-to-b from-cyan-400 via-blue-500 to-indigo-500 rounded-full origin-top"
        style={{ 
          scaleY,
          height: "100%",
          boxShadow: "0 0 8px rgba(34, 211, 238, 0.5), 0 0 20px rgba(59, 130, 246, 0.3)"
        }}
      />
    </div>
  );
}