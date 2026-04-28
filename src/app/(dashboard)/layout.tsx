"use client";
import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [time, setTime] = React.useState<string>("");

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(`${now.toISOString().split('T')[0]} // ${now.toLocaleTimeString()}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen bg-black overflow-hidden font-mono text-primary">
      <div className="scanline" />
      <div className="crt-overlay" />
      
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header / Breadcrumbs */}
        <header className="h-14 border-b border-primary/30 flex items-center px-8 bg-black/50 backdrop-blur-sm z-10 justify-between">
          <div className="flex items-center gap-4 text-xs text-primary/70">
            <span className="opacity-50">LOCATION:</span>
            <span className="text-primary font-bold uppercase tracking-widest">/root/cmd_center/stats</span>
          </div>
          
          <div className="flex gap-6 items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_5px_rgba(0,255,65,1)]" />
              <span className="text-[10px] text-primary uppercase">Uplink: ESTABLISHED</span>
            </div>
            <div className="text-[10px] text-primary/50 tabular-nums">
              {time || "LOADING_UPLINK..."}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8 custom-scrollbar">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
