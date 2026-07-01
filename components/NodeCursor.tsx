"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const glow = glowRef.current;
    if (!cursor || !glow) return;

    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    const dt = 0.15; // مقدار نرمی حرکت (هرچه کمتر، شناورتر)
    
    const quickSetX = gsap.quickSetter(cursor, "x", "px");
    const quickSetY = gsap.quickSetter(cursor, "y", "px");

    const render = () => {
      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;
      
      // تنظیم دقیق مرکز دایره توپر روی نوک موس (شعاعش ۸ پیکسل است، پس منها ۸)
      quickSetX(pos.x - 8); 
      quickSetY(pos.y - 8);

      requestAnimationFrame(render);
    };
    
    requestAnimationFrame(render);

    // ⚡ افکت تغییر اندازه هنگام هاور روی بخش‌های قابل تعامل
    const onMouseEnterLink = () => {
      gsap.to(cursor, { scale: 2, backgroundColor: "rgba(34, 211, 238, 0.4)", duration: 0.3 });
      gsap.to(glow, { scale: 1.5, opacity: 0.8, duration: 0.3 });
    };

    const onMouseLeaveLink = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: "rgba(34, 211, 238, 0.85)", duration: 0.3 });
      gsap.to(glow, { scale: 1, opacity: 0.4, duration: 0.3 });
    };

    const addLinkEvents = () => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], .group');
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnterLink);
        el.addEventListener("mouseleave", onMouseLeaveLink);
      });
    };

    addLinkEvents();

    const observer = new MutationObserver(addLinkEvents);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        body, a, button, select, input, [role="button"], .group {
          cursor: none !important;
        }
      `}</style>

      {/* 🟢 دایره توپر نئونی با ابعاد بهینه ۱۶ در ۱۶ پیکسل */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full bg-cyan-400/85 pointer-events-none z-[9999] transform-gpu will-change-transform mix-blend-screen flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]"
      >
        {/* 🔮 هاله درخشش نئونی شناور دور دایره توپر */}
        <div 
          ref={glowRef}
          className="absolute w-12 h-12 rounded-full bg-cyan-500/20 blur-[12px] pointer-events-none opacity-40 transform-gpu" 
        />
      </div>
    </>
  );
}