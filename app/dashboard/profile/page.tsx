"use client";

import { useState, useRef, ChangeEvent } from "react";
import { motion } from "framer-motion";

export default function AdvancedProfileTerminal() {
  const [username, setUsername] = useState("Mohi Dusti");
  const [comms, setComms] = useState("mohi@gmail.com");
  const [phone, setPhone] = useState("+98 912 xxx xxxx");
  const [country, setCountry] = useState("Iran");
  
  // سیستم داینامیک پیش‌نمایش آواتار
  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-8 font-mono text-[var(--text-body)] antialiased max-w-7xl mx-auto pb-12">
      
      {/* 🌌 TITLE CORE */}
      <div className="text-center md:text-left">
        <span className="text-[11px] text-cyan-400 tracking-[6px] uppercase block mb-1">Nexora Master Control</span>
        <h1 className="text-3xl font-black text-[var(--text-primary)] tracking-widest uppercase">AGENT PROFILE IDENTITY</h1>
      </div>

      {/* 🛰️ SECTION 1: TOP MAIN CARDS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* CARD 1: AVATAR GLOW BLOCK (گرید ۵) */}
        <div className="lg:col-span-5 rounded-3xl bg-[var(--card-bg)] border border-cyan-400/20 backdrop-blur-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-[0_0_60px_rgba(34,211,238,0.06)] h-[340px]">
          {/* Glow پشت آواتار */}
          <div className="absolute w-52 h-52 rounded-full bg-cyan-500/10 blur-[50px] pointer-events-none" />
          
          <div className="relative mb-5 cursor-pointer group/avatar" onClick={triggerFileInput}>
            {/* حلقه نورانی نئون دور عکس */}
            <div className="w-28 h-28 rounded-full border-2 border-cyan-400/40 p-1 flex items-center justify-center relative shadow-[0_0_30px_rgba(34,211,238,0.25)] group-hover/avatar:border-cyan-400/80 transition-all duration-300">
              <div className="w-full h-full rounded-full bg-[var(--surface-input)] border border-cyan-400/20 flex items-center justify-center overflow-hidden text-4xl">
                {avatarSrc ? (
                  <img src={avatarSrc} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  "👤"
                )}
              </div>
              
              {/* اورلی هاور برای آپلود */}
              <div className="absolute inset-1 rounded-full bg-[var(--hero-bg)]/60 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center text-[10px] text-cyan-400 font-bold transition-opacity duration-300">
                UPLOAD
              </div>
            </div>
            {/* Status کوچک سبز آنلاین */}
            <span className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-[#22c55e] border-4 border-[var(--surface-input)] shadow-[0_0_10px_#22c55e]" />
          </div>

          {/* فیلد هیدن آپلود عکس */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleAvatarChange} 
            accept="image/*" 
            className="hidden" 
          />

          <h2 className="text-2xl font-black text-[var(--text-primary)] tracking-wider uppercase">{username}</h2>
          <div className="text-[10px] text-cyan-400 mt-2 tracking-[3px] bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/20 uppercase font-bold">
            ONLINE FEED
          </div>
          <span className="text-xs text-[var(--text-muted)] mt-3">Node Register: #NX-2026-ALPHA</span>
        </div>

        {/* CARD 2: VIP DIGITAL MEMBER CARD (گرید ۷) */}
        <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent border border-purple-500/20 backdrop-blur-3xl p-6 flex flex-col justify-between relative overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.05)] h-[340px] group">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-purple-600/10 blur-[60px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-cyan-500/5 blur-[50px] pointer-events-none" />
          
          <div className="flex justify-between items-start relative z-10">
            <div>
              <span className="text-[9px] text-[var(--text-secondary)] uppercase tracking-[4px] block">Digital Matrix Core</span>
              <span className="text-sm font-black text-[var(--text-primary)] tracking-[5px]">NEXORA MEMBER CARD</span>
            </div>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-cyan-400 opacity-30 blur-[2px]" />
          </div>

          <div className="my-auto pt-6 relative z-10">
            <span className="text-xs text-[var(--text-muted)] block uppercase tracking-wider">Total Evaluated Balance</span>
            <div className="text-4xl font-black text-[var(--text-primary)] tracking-wide mt-1">
              $24,560 <span className="text-sm text-cyan-400 font-normal">USDT</span>
            </div>
          </div>

          <div className="flex justify-between items-end border-t border-[var(--border-muted)] pt-4 relative z-10">
            <div>
              <span className="text-sm font-black text-[var(--text-primary)] block tracking-wider">{username.toUpperCase()}</span>
              <span className="text-[10px] text-purple-400 font-black tracking-widest uppercase block mt-0.5">VIP LEVEL 02</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold">
                VERIFIED ✓
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 🛰️ SECTION 2: PERSONAL & VERIFICATION ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CARD 3: PERSONAL INFORMATION */}
        <div className="rounded-3xl bg-[var(--card-bg)] border border-cyan-400/10 backdrop-blur-2xl p-6 space-y-4 shadow-xl">
          <div className="border-b border-[var(--border-muted)] pb-2">
            <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-wider">📋 Personal Information</h3>
          </div>
          
          <div className="space-y-3.5 text-xs font-mono">
            {[
              { label: "Username", value: username, setter: setUsername },
              { label: "Email", value: comms, setter: setComms },
              { label: "Phone", value: phone, setter: setPhone },
              { label: "Country", value: country, setter: setCountry }
            ].map((row, i) => (
              <div key={i} className="group/row">
                <div className="flex justify-between items-center py-1">
                  <div className="w-full pr-4">
                    <span className="text-[10px] text-[var(--text-muted)] block uppercase tracking-wide">{row.label}</span>
                    <input 
                      type="text" 
                      value={row.value} 
                      onChange={(e) => row.setter(e.target.value)}
                      className="text-sm font-bold text-[var(--text-primary)] mt-0.5 bg-transparent border-none outline-none focus:text-cyan-400 w-full transition-colors"
                    />
                  </div>
                  <span className="text-[var(--text-muted)] group-hover/row:text-cyan-400 transition-colors p-1 text-xs opacity-40 group-hover/row:opacity-100">✎</span>
                </div>
                {i < 3 && <div className="h-px bg-[var(--surface-glass)] mt-2" />}
              </div>
            ))}
          </div>

          <button className="w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#2563eb] text-black font-black text-xs tracking-widest hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:scale-[1.01] transition-all">
            SAVE CHANGES CODE
          </button>
        </div>

        {/* CARD 4: IDENTITY VERIFICATION CARD */}
        <div className="rounded-3xl bg-[var(--card-bg)] border border-[var(--border-muted)] backdrop-blur-2xl p-6 flex flex-col justify-between shadow-xl">
          <div>
            <div className="border-b border-[var(--border-muted)] pb-2 mb-4">
              <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-wider">🛡️ Verification Matrix</h3>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Email", status: "✓", active: true },
                { name: "Phone", status: "✓", active: true },
                { name: "Identity", status: "◌ Pending", active: false }
              ].map((box, i) => (
                <div key={i} className={`p-3 rounded-xl border text-center font-mono transition-all ${
                  box.active 
                    ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" 
                    : "bg-amber-500/5 border-amber-500/20 text-amber-400 animate-pulse"
                }`}>
                  <span className="text-[10px] text-[var(--text-secondary)] block uppercase tracking-wide">{box.name}</span>
                  <span className="text-xs font-black block mt-2 tracking-tighter">{box.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--surface-elevated)] border border-[var(--sidebar-border)] flex justify-between items-center mt-6">
            <div>
              <span className="text-[9px] text-[var(--text-muted)] block uppercase">Current Vault Limit</span>
              <span className="text-xs font-black text-[var(--text-primary)]">LEVEL 2 CLEARANCE</span>
            </div>
            <span className="text-[10px] text-[var(--text-secondary)] font-bold bg-[var(--surface-glass)] px-2.5 py-1 rounded border border-[var(--card-border)]">UPGRADE DECK</span>
          </div>
        </div>

      </div>

      {/* 🛰️ SECTION 3: SECURITY & WALLET stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CARD 5: SECURITY DECK */}
        <div className="rounded-3xl bg-[var(--card-bg)] border border-[var(--border-muted)] backdrop-blur-2xl p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="border-b border-[var(--border-muted)] pb-2">
              <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-wider">🔒 Security Nodes</h3>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[var(--text-primary)] font-bold block">Two Factor Authentication</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Google Authenticator Token</span>
                </div>
                <span className="text-[10px] font-black text-[#22c55e] bg-[#22c55e]/10 border border-[#22c55e]/20 px-2 py-0.5 rounded">🟢 Enabled</span>
              </div>

              <div className="h-px bg-[var(--surface-glass)]" />

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[var(--text-primary)] font-bold block">Master Password</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Last changed 2 months ago</span>
                </div>
                <button className="text-[10px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors border border-[var(--card-border)] px-2 py-0.5 rounded hover:bg-[var(--surface-glass)]">Update</button>
              </div>

              <div className="h-px bg-[var(--surface-glass)]" />

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[var(--text-primary)] font-bold block">Active Vector Sessions</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Currently deployed connections</span>
                </div>
                <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">3 devices</span>
              </div>
            </div>
          </div>

          <button className="w-full mt-6 py-2 rounded-xl bg-transparent border border-[var(--card-border)] text-[var(--text-secondary)] font-bold text-xs tracking-widest hover:border-cyan-400/30 hover:text-cyan-400 transition-all">
            ADVANCED SECURITY CONSOLE
          </button>
        </div>

        {/* CARD 6: WALLET IDENTITY CONTROL */}
        <div className="rounded-3xl bg-[var(--card-bg)] border border-[var(--border-muted)] backdrop-blur-2xl p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="border-b border-[var(--border-muted)] pb-2">
              <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-wider">🪙 Crypto Identity Stream</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[10px] text-[var(--text-muted)] block uppercase">Total Balance</span>
                <span className="text-2xl font-black text-[var(--text-primary)] mt-0.5 block">$24,560</span>
              </div>
              <div>
                <span className="text-[10px] text-[var(--text-muted)] block uppercase">Main Asset Cluster</span>
                <span className="text-2xl font-black text-cyan-400 mt-0.5 block">BTC Node</span>
              </div>
            </div>

            {/* progress bar نئونی ولت اسکور */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-[var(--text-muted)] uppercase">Wallet Trust Score</span>
                <span className="text-cyan-400 font-black">98% Perfect</span>
              </div>
              <div className="w-full h-1.5 bg-[var(--surface-input)] rounded-full overflow-hidden border border-[var(--border-muted)]">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_10px_#22d3ee]" style={{ width: "98%" }} />
              </div>
            </div>
          </div>

          <div className="text-[9px] text-[var(--text-muted)] font-mono text-center pt-4 uppercase border-t border-[var(--border-muted)]">
            [ Sync Rate Aligned to Block Ledger ]
          </div>
        </div>

      </div>

      {/* 🛰️ SECTION 4: CONNECTED ACCOUNTS CARD */}
      <div className="rounded-3xl bg-[var(--card-bg)] border border-[var(--border-muted)] backdrop-blur-2xl p-6 shadow-xl">
        <div className="border-b border-[var(--border-muted)] pb-2 mb-4">
          <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-wider">🌐 Connected Gateway Accounts</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          {[
            { name: "Google Node", action: "✓ Connected", active: true },
            { name: "Apple Passport", action: "Connect Link", active: false },
            { name: "Telegram Channel", action: "Connect Link", active: false }
          ].map((acc, i) => (
            <div key={i} className="p-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--sidebar-border)] flex justify-between items-center">
              <span className="font-bold text-[var(--text-body)]">{acc.name}</span>
              <button className={`text-[10px] font-black ${acc.active ? "text-cyan-400" : "text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"}`}>
                [{acc.action}]
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 🛰️ SECTION 5: ACTIVITY TIMELINE */}
      <div className="rounded-3xl bg-[var(--card-bg)] border border-[var(--border-muted)] backdrop-blur-2xl p-6 shadow-xl">
        <div className="border-b border-[var(--border-muted)] pb-2 mb-4">
          <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-wider">⏱️ Recent Core Activity Logs</h3>
        </div>

        <div className="space-y-4 relative pl-4 border-l border-[var(--border-muted)] font-mono text-xs">
          {[
            { log: "Authorized System Access / Login from Chrome Node", time: "2 hours ago", color: "bg-cyan-400 shadow-[0_0_8px_#22d3ee]" },
            { log: "Master Encryption Key / Password Payload Modified", time: "Yesterday", color: "bg-purple-500 shadow-[0_0_8px_#8b5cf6]" },
            { log: "Inbound Vector Ingestion / 0.42 BTC Deposit Filled", time: "3 days ago", color: "bg-emerald-400 shadow-[0_0_8px_#22c55e]" }
          ].map((item, i) => (
            <div key={i} className="relative space-y-0.5">
              <span className={`absolute -left-[21px] top-1.5 w-2 h-2 rounded-full ${item.color}`} />
              <div className="font-bold text-[var(--text-body)]">{item.log}</div>
              <div className="text-[10px] text-[var(--text-muted)]">{item.time}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}