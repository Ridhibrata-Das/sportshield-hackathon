"use client";
import React, { useState, useEffect } from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { Shield, ChevronRight, Activity, Globe, Lock } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const { user, login } = useAuth();
  const router = useRouter();
  const [bootStep, setBootStep] = useState(0);
  const [isBooted, setIsBooted] = useState(false);

  const handleAction = async () => {
    if (user) {
      router.push("/dashboard");
    } else {
      await login();
    }
  };

  useEffect(() => {
    if (bootStep < 5) {
      const timer = setTimeout(() => setBootStep(bootStep + 1), 1200);
      return () => clearTimeout(timer);
    } else {
      setIsBooted(true);
    }
  }, [bootStep]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 overflow-hidden">
      <div className="scanline" />
      <div className="crt-overlay" />
      
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Side: Boot Sequence */}
        <TerminalWindow 
          title="system_init_sequence.sh" 
          className="h-[450px] shadow-[0_0_30px_rgba(0,255,65,0.2)]"
        >
          <div className="font-mono text-sm space-y-1">
            <div className="text-primary/60">SPORTS_SHIELD_OS [Version 2.0.4]</div>
            <div className="text-primary/60">(c) 2026 Anti-Gravity Systems. All rights reserved.</div>
            <br />
            
            {bootStep >= 0 && (
              <div className="flex gap-2">
                <span className="text-primary font-bold">root@sportsshield:~$</span>
                <TypewriterText text="./boot_security_layers.sh" delay={30} />
              </div>
            )}
            
            {bootStep >= 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary/80">
                [OK] Initializing Neural Vision Engine...
                <br />[OK] Loading GhostMark Steganography...
              </motion.div>
            )}
            
            {bootStep >= 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary/80">
                [OK] Connecting to Qdrant Vector DB...
                <br />[OK] Latency: 12ms | Nodes: 4
              </motion.div>
            )}
            
            {bootStep >= 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary/80">
                [OK] Setting up Global Web Crawler...
                <br />[OK] Found 4,291 protected assets in local cache.
              </motion.div>
            )}
            
            {bootStep >= 4 && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-white bg-primary px-2 py-1 inline-block mt-4"
              >
                SYSTEM_READY: PROTECTION_ACTIVE
              </motion.div>
            )}
          </div>
        </TerminalWindow>

        {/* Right Side: CTA */}
        <AnimatePresence>
          {isBooted && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary text-primary text-[10px] uppercase tracking-widest bg-primary/5">
                  <Activity className="w-3 h-3" /> Real-time Monitoring
                </div>
                <h1 className="text-5xl font-bold tracking-tighter text-glow leading-none">
                  DEFEND YOUR <br />
                  <span className="text-white">DIGITAL LEGACY</span>
                </h1>
                <p className="text-primary/70 text-lg leading-relaxed max-w-md">
                  Advanced AI-powered media protection for elite sports organizations. 
                  Detect, track, and mitigate unauthorized redistribution in near real-time.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 border border-primary/30 flex flex-col gap-2 bg-primary/5">
                  <Lock className="w-4 h-4 text-primary" />
                  <span className="font-bold uppercase text-primary">GhostMark</span>
                  <span className="text-primary/50 italic">Invisible Watermarking</span>
                </div>
                <div className="p-3 border border-primary/30 flex flex-col gap-2 bg-primary/5">
                  <Globe className="w-4 h-4 text-primary" />
                  <span className="font-bold uppercase text-primary">Crawler</span>
                  <span className="text-primary/50 italic">Global OSINT Matching</span>
                </div>
              </div>

              <button 
                onClick={handleAction}
                className="group flex items-center justify-between bg-primary text-black px-6 py-4 font-bold uppercase tracking-tighter hover:bg-white transition-colors w-full"
              >
                <span>{user ? "Enter Command Center" : "Initialize Secure Uplink"}</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
