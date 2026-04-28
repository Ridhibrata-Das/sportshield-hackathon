"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Shield, 
  LayoutDashboard, 
  FileSearch, 
  AlertTriangle, 
  Settings, 
  LogOut,
  Database
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Registry", icon: Database, path: "/registry" },
  { name: "Violations", icon: AlertTriangle, path: "/violations" },
  { name: "Scanner", icon: FileSearch, path: "/scanner" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 border-r border-primary flex flex-col h-screen bg-black relative">
      {/* Brand */}
      <div className="p-6 border-b border-primary flex items-center gap-3">
        <Shield className="text-primary w-8 h-8 drop-shadow-[0_0_5px_rgba(0,255,65,0.5)]" />
        <div className="flex flex-col">
          <span className="font-bold text-xl tracking-tighter text-glow">SPORTS<span className="text-white">SHIELD</span></span>
          <span className="text-[10px] text-primary/70 uppercase">v2.0.4-LOCKED</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 transition-all duration-200 group relative",
                isActive 
                  ? "bg-primary text-black" 
                  : "text-primary hover:bg-primary/10"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-nav"
                  className="absolute left-0 w-1 h-full bg-white"
                />
              )}
              <item.icon className={cn("w-5 h-5", isActive ? "text-black" : "text-primary")} />
              <span className="font-medium tracking-tight uppercase text-sm">
                [{item.name}]
              </span>
              
              {!isActive && (
                <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-[10px]">
                  {"<< "}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User / Footer */}
      <div className="p-4 border-t border-primary/30 mt-auto">
        <div className="bg-secondary/20 p-3 border border-primary/30 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary flex items-center justify-center text-black font-bold text-[10px] overflow-hidden">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              user?.displayName?.slice(0, 2).toUpperCase() || "SY"
            )}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-[10px] font-bold truncate uppercase text-primary">
              {user?.displayName || "System_User"}
            </span>
            <span className="text-[8px] text-primary/50 truncate">
              {user?.email || "auth_pending"}
            </span>
          </div>
          <button 
            onClick={() => logout()}
            className="ml-auto text-primary/50 hover:text-primary transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
