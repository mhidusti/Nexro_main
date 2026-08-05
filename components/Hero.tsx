"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react"; 

gsap.registerPlugin(ScrollTrigger);

const staticDustPositions = [
  { top: "12%", left: "15%" }, { top: "45%", left: "85%" },
  { top: "75%", left: "25%" }, { top: "28%", left: "70%" },
  { top: "85%", left: "60%" }, { top: "50%", left: "10%" },
  { top: "20%", left: "40%" }, { top: "65%", left: "90%" },
  { top: "35%", left: "30%" }, { top: "90%", left: "15%" },
  { top: "15%", left: "75%" }, { top: "60%", left: "50%" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const descRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reflectionRef = useRef<HTMLDivElement>(null);
  const glintRef = useRef<HTMLDivElement>(null);
  const floatingAssetsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  
  const balanceRef = useRef<HTMLHeadingElement>(null);
  const yieldRef = useRef<HTMLSpanElement>(null);

  const title = "The future of immersive devices";
  const wordsArray = title.split(" ");

  useEffect(() => {
    const tickerObj = { balance: 48295.12, yield: 14.2 };
    
    const updateNumbers = () => {
      if (balanceRef.current) {
        balanceRef.current.innerText = `$${tickerObj.balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }
      if (yieldRef.current) {
        yieldRef.current.innerText = `+${tickerObj.yield.toFixed(1)}%`;
      }
    };

    const liveMarketInterval = setInterval(() => {
      const changePercent = (Math.random() - 0.48) * 0.1;
      tickerObj.balance += tickerObj.balance * (changePercent / 100);
      tickerObj.yield += changePercent;
      updateNumbers();
    }, 2500);

    return () => clearInterval(liveMarketInterval);
  }, []);

  useGSAP(() => {
    const words = wordRefs.current.filter(Boolean);
    if (!words.length || !phoneRef.current) return;

    const isMobile = window.matchMedia("(pointer: coarse)").matches;

    // انیمیشن شفق‌های پس‌زمینه
    gsap.to(".aurora-1", { x: "+=10%", y: "-=5%", duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".aurora-2", { x: "-=8%", y: "+=12%", duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" });
    
    gsap.to(bgTextRef.current, {
      y: "+=15",
      textShadow: "0 0 60px rgba(34,211,238,0.15)",
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    if (!isMobile) {
      gsap.utils.toArray(".cosmic-dust").forEach((dust: any, i) => {
        gsap.to(dust, {
          y: `+=${Math.random() * 40 - 20}`,
          x: `+=${Math.random() * 40 - 20}`,
          opacity: Math.random() * 0.4 + 0.3,
          duration: 4 + Math.random() * 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.1
        });
      });
    }

    // تایم‌لاین اصلی اسکرول
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2800",
        scrub: isMobile ? 0.6 : 1.2,
        pin: true,
        anticipatePin: 1,
      }
    });

    // لایه اول انیمیشن (ورود المنت‌ها)
    tl.fromTo(bgTextRef.current, { scale: 1.3, letterSpacing: "30px", opacity: 0 }, { scale: 0.95, letterSpacing: "8px", opacity: 0.12, duration: 1 }, 0);
    tl.fromTo(words, { opacity: 0, y: 40, filter: "blur(8px)", rotateX: -60 }, { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", stagger: 0.04, ease: "power3.out", duration: 1 }, 0.1);
    tl.fromTo(phoneRef.current, { scale: isMobile ? 0.6 : 0.4, rotateY: -30, rotateX: 15, z: -400, y: 60 }, { scale: isMobile ? 0.85 : 0.9, rotateY: -10, rotateX: 5, z: 0, y: 0, ease: "power3.out", duration: 1 }, 0);
    tl.fromTo(gridRef.current, { y: 0, rotateX: 60 }, { y: -120, ease: "none", duration: 1 }, 0);
    tl.fromTo(reflectionRef.current, { x: "-100%", y: "-100%" }, { x: "100%", y: "100%", duration: 1 }, 0.2);
    tl.fromTo(glintRef.current, { opacity: 0, scaleY: 0 }, { opacity: 0.6, scaleY: 1, duration: 0.7 }, 0.3);
    tl.fromTo([ctaRef.current, scrollIndicatorRef.current], { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4 }, 0.6);

    // لایه دوم انیمیشن (نمایش بخش‌های شناور کوین‌ها)
    tl.to(phoneRef.current, { scale: 1.05, rotateY: 0, rotateX: 0, y: -10, ease: "power2.inOut", duration: 1 }, 1);
    tl.to([words, descRef.current, ctaRef.current], { opacity: 0.15, filter: "blur(3px)", y: -20, stagger: 0.02, duration: 1 }, 1);
    tl.to(scrollIndicatorRef.current, { opacity: 0, y: -10, duration: 0.5 }, 1);
    tl.fromTo(floatingAssetsRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1 }, 1);
    tl.to(glintRef.current, { x: "120%", duration: 1, ease: "power2.inOut" }, 1);

    // 💥 لایه سوم و نهایی (خروج کامل و حل مشکل غیب شدن برای باز شدن راه کارت‌ها)
    tl.to(phoneRef.current, { scale: isMobile ? 2.2 : 2.7, opacity: 0, ease: "power2.in", duration: 1 }, 2);
    tl.to(floatingAssetsRef.current, { scale: 1.4, opacity: 0, duration: 1 }, 2);
    tl.to(bgTextRef.current, { scale: 0.6, opacity: 0, letterSpacing: "50px", duration: 1, ease: "power2.in" }, 2);
    tl.to(gridRef.current, { opacity: 0, duration: 0.5 }, 2);
    tl.to(bgRef.current, { scale: 1.1, opacity: 0, duration: 1 }, 2);
    
    // حل تداخل لایه‌ها با محو کردن کامل و از بین بردن زیک ایندکس کانتینر اصلی هیرو
    tl.to(sectionRef.current, { 
      opacity: 0, 
      visibility: "hidden", 
      pointerEvents: "none", 
      zIndex: -10, 
      duration: 0.1 
    }, 2.9);

    // انیمیشن کوین‌های شناور کناری
    gsap.to(".floating-coin-1", { y: "-=12", rotation: 6, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".floating-coin-2", { y: "+=15", rotation: -8, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.3 });
    gsap.to(".floating-coin-3", { y: "-=10", rotation: 10, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.6 });

    const onMouseMove = (e: MouseEvent) => {
      if (isMobile || ScrollTrigger.isScrolling()) return;
      
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      gsap.to(phoneRef.current, { rotateY: dx * 6, rotateX: -dy * 6, duration: 0.8, ease: "power2.out", overwrite: "auto" });
      gsap.to(reflectionRef.current, { x: `${dx * 25}%`, y: `${dy * 25}%`, duration: 0.8, ease: "power2.out", overwrite: "auto" });
      gsap.to(bgRef.current, { x: dx * 15, y: dy * 15, duration: 1.5, ease: "power1.out", overwrite: "auto" });
      gsap.to(bgTextRef.current, { x: -dx * 25, y: -dy * 25, duration: 1.2, ease: "power2.out", overwrite: "auto" });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[var(--hero-bg)] select-none perspective-[1500px] z-20 transform-gpu will-change-transform theme-transition"
    >
      {/* BACKGROUND LAYER */}
      <div ref={bgRef} className="absolute inset-0 transform-gpu will-change-transform z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-bg-from)] via-[var(--hero-bg-via)] to-[var(--hero-bg-to)]" />
        <div className="aurora-1 absolute top-[10%] left-[5%] w-[60vw] h-[60vw] rounded-full bg-cyan-500/10 blur-[130px] mix-blend-screen pointer-events-none transform-gpu" />
        <div className="aurora-2 absolute bottom-[5%] right-[5%] w-[50vw] h-[50vw] rounded-full bg-blue-600/10 blur-[140px] mix-blend-screen pointer-events-none transform-gpu" />
        
        {staticDustPositions.map((pos, i) => (
          <div
            key={i}
            className="cosmic-dust absolute w-1 h-1 md:w-1.5 md:h-1.5 bg-cyan-400/40 rounded-full blur-[0.5px] hidden sm:block"
            style={{
              top: pos.top,
              left: pos.left,
              boxShadow: "0 0 10px rgba(34,211,238,0.6)"
            }}
          />
        ))}
      </div>

      {/* MATRIX GRID */}
      <div 
        ref={gridRef}
        className="absolute inset-0 opacity-[0.05] pointer-events-none transform-gpu will-change-transform z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 243, 255, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 243, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
          transform: "rotateX(65deg) scale(1.8)",
          transformOrigin: "top center"
        }}
      />

      {/* CONSTELLATIONS */}
      <div className="absolute inset-0 opacity-15 pointer-events-none z-10 hidden sm:block">
        <svg className="w-full h-full stroke-cyan-500/10 stroke-[0.5] fill-none">
          <circle cx="20%" cy="30%" r="2" className="fill-cyan-400/30 animate-ping" style={{ animationDuration: '4s' }} />
          <circle cx="80%" cy="20%" r="1.5" className="fill-blue-400/20" />
          <circle cx="75%" cy="70%" r="2.5" className="fill-cyan-400/20 animate-ping" style={{ animationDuration: '6s' }} />
          <line x1="20%" y1="30%" x2="40%" y2="50%" />
          <line x1="80%" y1="20%" x2="70%" y2="45%" />
          <line x1="75%" y1="70%" x2="85%" y2="50%" />
        </svg>
      </div>

      {/* NOISE OVERLAY */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      {/* VIGNETTE */}
      <div className="absolute inset-0 pointer-events-none z-40" style={{ background: "radial-gradient(circle at center, transparent 30%, var(--vignette) 100%)" }} />

      {/* NEXORA TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-10">
        <h1
          ref={bgTextRef}
          className="text-[110px] md:text-[260px] font-black text-transparent bg-clip-text bg-gradient-to-b from-cyan-400/12 via-cyan-500/3 to-transparent uppercase select-none transform-gpu will-change-transform tracking-wider"
        >
          NEXORA
        </h1>
      </div>

      {/* CONTENT INTERFACE */}
      <div className="h-screen w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-24 relative z-20 pt-20 md:pt-0">
        <div className="max-w-xl flex flex-col justify-center">
          <h1 className="text-3xl md:text-7xl font-bold text-[var(--text-primary)] leading-[1.2] flex flex-wrap tracking-tight">
            {wordsArray.map((word, i) => (
              <span
                key={i}
                ref={(el) => { wordRefs.current[i] = el; }}
                className="mr-2 md:mr-4 inline-block transform-gpu will-change-transform origin-left"
              >
                {word}
              </span>
            ))}
          </h1>

          <p ref={descRef} className="text-[var(--text-secondary)] mt-4 text-xs md:text-lg max-w-md font-light leading-relaxed transform-gpu will-change-transform">
            Experience decentralization visualised through Apple-grade fluid interactions and real-time market depths.
          </p>

          <div ref={ctaRef} className="mt-6 flex gap-3 items-center opacity-0 transform-gpu">
            <button className="relative group overflow-hidden px-6 md:px-8 py-3 rounded-full bg-cyan-400 text-black font-semibold text-xs md:text-sm tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              <span className="relative z-10">Connect Wallet</span>
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transform origin-left transition-transform duration-500 ease-out" />
            </button>
            <button className="px-5 py-3 rounded-full border border-[var(--card-border)] text-[var(--text-primary)] font-medium text-xs md:text-sm hover:bg-[var(--surface-glass)] transition-all">
              Explore Assets
            </button>
          </div>
        </div>

        {/* PHONE 3D CONTAINER */}
        <div className="relative flex items-center justify-center min-h-[40vh] md:min-h-screen w-full md:w-1/2 mt-4 md:mt-0">
          <div ref={floatingAssetsRef} className="absolute inset-0 pointer-events-none z-30 opacity-0 hidden md:block transform-gpu">
            <div className="floating-coin-1 absolute top-[22%] left-[10%] bg-gradient-to-br from-amber-400 to-amber-600 w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(245,158,11,0.45)] border border-amber-300/30 font-bold text-black text-xl transform-gpu">₿</div>
            <div className="floating-coin-2 absolute top-[60%] left-[5%] bg-gradient-to-br from-indigo-400 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.45)] border border-indigo-300/30 font-semibold text-[var(--text-primary)] text-lg transform-gpu">♦</div>
            <div className="floating-coin-3 absolute top-[40%] right-[5%] bg-gradient-to-br from-purple-400 via-fuchsia-500 to-emerald-400 w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(217,70,239,0.4)] border border-fuchsia-300/20 text-xs font-black text-[var(--text-primary)] transform-gpu">SOL</div>
          </div>

          <div ref={phoneRef} className="relative w-[240px] md:w-[320px] h-[490px] md:h-[650px] transform-gpu will-change-transform" style={{ transformStyle: "preserve-3d" }}>
            <div className="absolute inset-0 blur-[60px] opacity-30 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-[60px] pointer-events-none transform-gpu" />
            <div className="relative w-full h-full rounded-[48px] md:rounded-[56px] p-[2px] bg-gradient-to-br from-white/25 via-cyan-400/20 to-black/80 backdrop-blur-md shadow-2xl overflow-hidden">
              <div ref={glintRef} className="absolute inset-0 w-[30%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 opacity-0 pointer-events-none z-45 transform -translate-x-full will-change-transform" />
              <div className="absolute inset-[6px] md:inset-[8px] rounded-[42px] md:rounded-[48px] bg-[var(--phone-bg)] border border-[var(--border-muted)] overflow-hidden">
                <div ref={reflectionRef} className="absolute inset-0 bg-gradient-to-br from-white/12 via-white/0 to-transparent opacity-60 pointer-events-none z-40 transform will-change-transform" />
                
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-[90px] h-[24px] rounded-full bg-[var(--phone-notch)] border border-[var(--card-border)] z-50 flex items-center justify-between px-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40" />
                  <div className="w-8 h-0.5 bg-[var(--surface-glass-hover)] rounded-full" />
                </div>

                <div className="h-full w-full pt-12 pb-5 px-4 flex flex-col justify-between text-left font-sans select-none">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-cyan-400/60 font-bold">Total Balance</p>
                    <h3 ref={balanceRef} className="text-xl font-bold text-[var(--text-primary)] mt-0.5">$48,295.12</h3>
                  </div>

                  <div className="my-2 p-2.5 rounded-xl bg-[var(--card-bg)] border border-[var(--border-muted)]">
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-[var(--text-primary)]/60">Portfolio Yield</span>
                      <span ref={yieldRef} className="text-emerald-400 font-medium">+14.2%</span>
                    </div>
                    <svg viewBox="0 0 200 40" className="w-full h-10 stroke-cyan-400 fill-none stroke-2">
                      <path d="M0,30 Q30,10 60,25 T120,5 T180,15 T200,2" className="drop-shadow-[0_2px_8px_rgba(34,211,238,0.4)]" />
                    </svg>
                  </div>

                  <div className="flex-1 flex flex-col gap-1.5 overflow-hidden mt-1">
                    <p className="text-[9px] text-[var(--text-primary)]/40 uppercase tracking-widest font-semibold mb-0.5">Assets</p>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-[var(--table-header)] border border-[var(--border-muted)]">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 font-bold text-[10px]">₿</div>
                        <div>
                          <p className="text-[11px] font-semibold text-[var(--text-primary)]">Bitcoin</p>
                          <p className="text-[9px] text-[var(--text-primary)]/40">0.54 BTC</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-medium text-[var(--text-primary)]">$34,810</p>
                        <p className="text-[8px] text-emerald-400">+2.4%</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-2 rounded-lg bg-[var(--table-header)] border border-[var(--border-muted)]">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-[10px]">♦</div>
                        <div>
                          <p className="text-[11px] font-semibold text-[var(--text-primary)]">Ethereum</p>
                          <p className="text-[9px] text-[var(--text-primary)]/40">3.82 ETH</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-medium text-[var(--text-primary)]">$11,245</p>
                        <p className="text-[8px] text-rose-400">-0.8%</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-1.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-center text-cyan-300 font-medium text-[11px] backdrop-blur-md">
                    Quick Swap
                  </div>
                </div>

                <div className="absolute bottom-1 w-20 h-0.5 bg-[var(--surface-glass-hover)] rounded-full left-1/2 -translate-x-1/2 z-50" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div ref={scrollIndicatorRef} className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-40 opacity-0 pointer-events-none transform-gpu">
        <span className="text-[9px] tracking-[3px] uppercase font-semibold text-cyan-400/50">Scroll to Immerse</span>
        <div className="w-[16px] h-[26px] rounded-full border border-cyan-400/30 flex justify-center p-0.5">
          <div className="w-0.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}