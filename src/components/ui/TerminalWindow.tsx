import React from "react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title,
  children,
  className,
  headerClassName,
}) => {
  return (
    <div className={cn("terminal-border bg-black/80 flex flex-col overflow-hidden", className)}>
      {/* Header */}
      <div className={cn("bg-primary text-black px-3 py-1 flex justify-between items-center", headerClassName)}>
        <span className="font-bold text-sm uppercase tracking-tighter">
          {">"} {title}
        </span>
        <div className="flex gap-2">
          <div className="w-3 h-3 border border-black" />
          <div className="w-3 h-3 border border-black" />
          <div className="w-3 h-3 bg-black" />
        </div>
      </div>
      
      {/* Body */}
      <div className="p-4 flex-1 overflow-auto">
        {children}
      </div>
      
      {/* Footer / Status Line */}
      <div className="border-t border-primary/30 px-3 py-0.5 flex justify-between text-[10px] text-primary/50 uppercase">
        <span>Status: Online</span>
        <span>Secure.Link.V1.2</span>
      </div>
    </div>
  );
};
