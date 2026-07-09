"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function SecuritySettingsPage() {
  const [fa2, setFa2] = useState(true);
  const [smsAuth, setSmsAuth] = useState(false);
  const [antiPhishing, setAntiPhishing] = useState("NEXORA_SECURE_NODE_2026");

  const activeSessions = [
    { device: "QuantumTerminal / Brave MacOS", ip: "185.220.101.5", location: "Orbital Node (Tehran)", status: "CURRENT_NODE", current: true },
    { device: "Mobile Link / Nexora App iOS", ip: "192.168.1.45", location: "Local Network", status: "STANDBY", current: false },
  ];

  return (
    <div className="space-y-6 font-mono text-slate-200">
      
      {/* 🛡️ ۱. SECURITY OVERVIEW SCREEN (وضعیت کلی فایروال) */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#020a10]/60 via-[#03111c]/40 to-[#020a10]/60 backdrop-blur-xl border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/[0.02] blur-3xl rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <div className="text-[10px] text-cyan-400/80 uppercase tracking-[4px] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse" />
              Mainframe Firewall Status
            </div>
            <h2 className="text-xl font-black text-white tracking-wider">COMMAND NODE PROTOCOLS</h2>
            <p className="text-xs text-slate-500">Configure global cryptographic shields and access vectors.</p>
          </div>

          {/* لول امنیتی گرافیکی */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-900 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center font-bold text-emerald-400 text-xs shadow-[0_0_15px_rgba(52,211,153,0.1)]">
              <span>85%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block uppercase">Shield Grade</span>
              <span className="text-xs font-bold text-white">HIGHLY SECURED</span>
            </div>
          </div>
        </div>
      </div>

      {/* ⚙️ ۲. TWO-COLUMN CONFIGURATION MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ستون سمت چپ: ماژول‌های احراز هویت دوعاملی (گرید ۷) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#020a10]/40 border border-slate-900 space-y-6">
          <div className="border-b border-slate-900 pb-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">◈ Identity Verification Gates</h3>
          </div>

          {/* سوئیچ 2FA گوگل */}
          <div className="flex justify-between items-center p-4 rounded-xl bg-slate-950/40 border border-slate-900/60 hover:border-cyan-500/10 transition-colors">
            <div className="space-y-1 pr-4">
              <span className="text-xs font-bold text-white block">Authenticator App (2FA)</span>
              <span className="text-[10px] text-slate-500 block">Require temporary quantum token generator for withdrawals and key changes.</span>
            </div>
            <button 
              onClick={() => setFa2(!fa2)}
              className={`w-10 h-5 rounded-full p-0.5 transition-all duration-300 outline-none ${fa2 ? "bg-cyan-500/20 border border-cyan-400/30" : "bg-slate-900 border border-slate-800"}`}
            >
              <div className={`w-3.5 h-3.5 rounded-full transition-transform duration-300 ${fa2 ? "translate-x-5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "bg-slate-600"}`} />
            </button>
          </div>

          {/* سوئیچ SMS Auth */}
          <div className="flex justify-between items-center p-4 rounded-xl bg-slate-950/40 border border-slate-900/60 hover:border-cyan-500/10 transition-colors">
            <div className="space-y-1 pr-4">
              <span className="text-xs font-bold text-white block">SMS Gateway Authentication</span>
              <span className="text-[10px] text-slate-500 block">Backup cellular payload transmission for critical transaction approval.</span>
            </div>
            <button 
              onClick={() => setSmsAuth(!smsAuth)}
              className={`w-10 h-5 rounded-full p-0.5 transition-all duration-300 outline-none ${smsAuth ? "bg-cyan-500/20 border border-cyan-400/30" : "bg-slate-900 border border-slate-800"}`}
            >
              <div className={`w-3.5 h-3.5 rounded-full transition-transform duration-300 ${smsAuth ? "translate-x-5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "bg-slate-600"}`} />
            </button>
          </div>

          {/* فیلد آنتی فیشینگ */}
          <div className="space-y-2 pt-2">
            <span className="text-[10px] text-slate-500 uppercase tracking-wide">Anti-Phishing Verification Key</span>
            <input 
              type="text" 
              value={antiPhishing}
              onChange={(e) => setAntiPhishing(e.target.value)}
              className="w-full p-3 text-xs bg-slate-950 border border-slate-900 rounded-xl text-cyan-400 font-mono outline-none focus:border-cyan-500/30 transition-colors"
            />
            <span className="text-[9px] text-slate-600 block">This key will appear on all secure transactional emails dispatched by Nexora.</span>
          </div>
        </div>

        {/* ستون سمت راست: نشست‌های فعال سیستمی (گرید ۵) */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#020a10]/20 border border-slate-900 flex flex-col justify-between h-auto lg:h-full min-h-[350px]">
          <div className="space-y-4">
            <div className="border-b border-slate-900 pb-3 flex justify-between items-center">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">📡 Active Vector Sessions</h3>
              <span className="text-[9px] text-slate-600">LIVE SYNC</span>
            </div>

            <div className="space-y-3">
              {activeSessions.map((session, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-950/40 border border-slate-900/80 text-xs relative overflow-hidden group hover:border-white/5 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-slate-200 block tracking-wide">{session.device}</span>
                      <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">{session.ip} • {session.location}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-black tracking-tighter ${
                      session.current ? "bg-cyan-500/10 text-cyan-400 border border-cyan-400/20" : "bg-slate-900 text-slate-500"
                    }`}>
                      {session.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full mt-6 p-2.5 rounded-xl bg-red-950/10 border border-red-500/20 text-red-400 text-xs font-bold hover:bg-red-950/20 transition-all">
            TERMINATE ALL OTHER CORES
          </button>
        </div>

      </div>

    </div>
  );
}