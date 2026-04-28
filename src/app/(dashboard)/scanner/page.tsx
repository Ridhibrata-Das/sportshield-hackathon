"use client";
import React, { useState } from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { 
  FileSearch, 
  Globe, 
  Search, 
  Cpu, 
  Fingerprint,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Scanner() {
  const [url, setUrl] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const startScan = () => {
    if (!url) return;
    setIsScanning(true);
    setResult(null);
    
    setTimeout(() => {
      setIsScanning(false);
      setResult({
        match: Math.random() > 0.5,
        confidence: (Math.random() * 100).toFixed(2),
        source: url,
        foundAt: new Date().toISOString()
      });
    }, 4000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tighter uppercase flex items-center gap-2 text-glow">
          <FileSearch className="w-8 h-8 text-primary" />
          Neural Scanner
        </h2>
        <p className="text-primary/60 text-xs">
          Input a URL or upload a file to perform a cross-platform similarity analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <TerminalWindow title="neural_probe_input.sys">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-primary/70">Target URL (Twitter, Instagram, YouTube, etc.)</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://platform.com/p/..."
                  className="flex-1 bg-black border border-primary/30 px-4 py-3 text-xs focus:outline-none focus:border-primary placeholder:text-primary/20"
                />
                <button 
                  onClick={startScan}
                  disabled={isScanning || !url}
                  className="bg-primary text-black px-6 py-3 font-bold uppercase tracking-tighter hover:bg-white transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  PROBE
                </button>
              </div>
            </div>

            <div className="p-4 border border-primary/10 bg-primary/5 space-y-4">
              <div className="flex items-center gap-4">
                <Cpu className={`w-6 h-6 text-primary ${isScanning ? 'animate-pulse' : ''}`} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Engine Status: IDLE</span>
              </div>
              <div className="h-1 w-full bg-primary/10 relative overflow-hidden">
                {isScanning && (
                  <motion.div 
                    initial={{ left: "-100%" }}
                    animate={{ left: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute top-0 h-full w-1/2 bg-primary shadow-[0_0_10px_rgba(0,255,65,1)]"
                  />
                )}
              </div>
            </div>
          </div>
        </TerminalWindow>

        {/* Results Section */}
        <TerminalWindow title="scan_report_output.log">
          <AnimatePresence mode="wait">
            {!isScanning && !result && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-primary/30 py-12"
              >
                <Fingerprint className="w-16 h-16 mb-4 opacity-20" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Waiting for probe input...</span>
              </motion.div>
            )}

            {isScanning && (
              <motion.div 
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4 font-mono text-[10px]"
              >
                <div className="text-primary animate-pulse">{">"} Initiating semantic hash lookup...</div>
                <div className="text-primary/70">{">"} Requesting headers from {url.slice(0, 30)}...</div>
                <div className="text-primary/70">{">"} Extracting keyframes for CLIP embedding...</div>
                <div className="text-primary/70">{">"} Querying Qdrant index [4,291 records]...</div>
                <div className="text-primary/70">{">"} Calculating GhostMark probability...</div>
              </motion.div>
            )}

            {result && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className={`p-4 border ${result.match ? 'border-red-500 bg-red-500/5' : 'border-primary bg-primary/5'} flex items-center gap-4`}>
                  {result.match ? <AlertCircle className="w-8 h-8 text-red-500" /> : <CheckCircle className="w-8 h-8 text-primary" />}
                  <div>
                    <div className={`text-sm font-bold uppercase ${result.match ? 'text-red-500' : 'text-primary'}`}>
                      {result.match ? 'UNAUTHORIZED_COPY_DETECTED' : 'NO_MATCH_FOUND'}
                    </div>
                    <div className="text-[10px] text-primary/50 uppercase">Confidence Score: {result.confidence}%</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 border border-primary/20 space-y-1">
                    <span className="text-[8px] text-primary/40 uppercase">Detected At</span>
                    <div className="text-[10px] font-bold uppercase truncate">{result.foundAt}</div>
                  </div>
                  <div className="p-3 border border-primary/20 space-y-1">
                    <span className="text-[8px] text-primary/40 uppercase">Target Platform</span>
                    <div className="text-[10px] font-bold uppercase">Twitter / X</div>
                  </div>
                </div>

                {result.match && (
                  <button className="w-full bg-red-600 text-white py-3 font-bold uppercase tracking-tighter hover:bg-red-500 transition-colors">
                    GENERATE_TAKEDOWN_NOTICE
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </TerminalWindow>
      </div>
    </div>
  );
}
