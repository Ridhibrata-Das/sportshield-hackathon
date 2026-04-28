"use client";
import React from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { 
  Settings as SettingsIcon, 
  User, 
  Lock, 
  Bell, 
  Cpu,
  Globe,
  Save
} from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tighter uppercase flex items-center gap-2 text-glow">
          <SettingsIcon className="w-8 h-8 text-primary" />
          System Config
        </h2>
        <p className="text-primary/60 text-xs">
          Manage your organizational protection parameters and security credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-8">
          <TerminalWindow title="user_profile.cfg">
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 border border-primary/20 bg-primary/5">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-black font-bold text-xl">
                  AD
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-primary">Admin_Root</div>
                  <div className="text-[10px] text-primary/50 uppercase">Owner // Enterprise Tier</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-primary/50">Organization Email</label>
                  <input type="text" value="admin@nba.com" readOnly className="w-full bg-black border border-primary/20 px-3 py-2 text-[10px] text-primary/70" />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-primary/50">Organization Name</label>
                  <input type="text" value="National Basketball Association" readOnly className="w-full bg-black border border-primary/20 px-3 py-2 text-[10px] text-primary/70" />
                </div>
              </div>
            </div>
          </TerminalWindow>

          <TerminalWindow title="security_credentials.key">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] uppercase">
                <span className="text-primary/70">API_KEY_SECURE_LINK</span>
                <span className="font-mono text-primary/30">SK_**************_902</span>
              </div>
              <button className="w-full py-2 border border-primary/30 text-[10px] uppercase font-bold hover:bg-primary/10 transition-colors">
                Regenerate Master Token
              </button>
            </div>
          </TerminalWindow>
        </div>

        <div className="space-y-8">
          <TerminalWindow title="protection_parameters.sys">
            <div className="space-y-6">
              {[
                { label: "Neural Match Sensitivity", desc: "Lower increases recall, higher increases precision", val: "85%" },
                { label: "GhostMark Strength", desc: "Invisible watermark persistence vs visibility", val: "MED" },
                { label: "Auto-DMCA Trigger", desc: "Automatically issue notices for >95% matches", val: "OFF" },
                { label: "Global Crawler Speed", desc: "Number of concurrent scanning threads", val: "FAST" },
              ].map((param) => (
                <div key={param.label} className="flex justify-between items-start border-b border-primary/10 pb-4">
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold uppercase text-primary">{param.label}</div>
                    <div className="text-[8px] text-primary/40 uppercase">{param.desc}</div>
                  </div>
                  <div className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1">
                    {param.val}
                  </div>
                </div>
              ))}
              
              <button className="w-full bg-primary text-black py-3 font-bold uppercase tracking-tighter flex items-center justify-center gap-2 hover:bg-white transition-colors">
                <Save className="w-4 h-4" />
                Commit Configuration
              </button>
            </div>
          </TerminalWindow>
        </div>
      </div>
    </div>
  );
}
