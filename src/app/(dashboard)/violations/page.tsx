"use client";
import React, { useState } from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { 
  AlertTriangle, 
  ExternalLink, 
  Gavel, 
  Search,
  Filter,
  Download,
  FileText
} from "lucide-react";
import { 
  fetchViolations, 
  resolveViolation, 
  getDMCANotice 
} from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function Violations() {
  const { user } = useAuth();
  const [violations, setViolations] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = useState("ALL");

  const loadViolations = React.useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await fetchViolations(user.uid);
      setViolations(data.violations);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  React.useEffect(() => { loadViolations(); }, [loadViolations]);

  const handleResolve = async (id: string) => {
    try {
      await resolveViolation(id);
      loadViolations();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTakedown = async (id: string) => {
    try {
      const notice = await getDMCANotice(id);
      // Create a blob and download it
      const blob = new Blob([notice], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dmca_notice_${id.slice(0, 8)}.txt`;
      a.click();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredViolations = violations.filter(v => 
    v.asset_name.toLowerCase().includes(search.toLowerCase()) ||
    v.platform.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tighter uppercase flex items-center gap-2 text-red-500 text-glow">
          <AlertTriangle className="w-8 h-8" />
          Violation Tracker
        </h2>
        <p className="text-primary/60 text-xs">
          Monitoring unauthorized content propagation across the open web.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Table Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 border border-primary/30 bg-primary/5">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 border-r border-primary/30 pr-6">
              <Filter className="w-4 h-4 text-primary/50" />
              {["ALL", "DETECTED", "DMCA_ACTIVE", "REVIEW"].map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-[10px] px-2 py-1 uppercase font-bold transition-colors ${filter === f ? 'bg-primary text-black' : 'text-primary/50 hover:text-primary'}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/30" />
              <input 
                type="text" 
                placeholder="FILTER_BY_USER_OR_ASSET..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-black border border-primary/30 pl-10 pr-4 py-2 text-[10px] w-64 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 border border-primary text-[10px] font-bold uppercase hover:bg-primary hover:text-black transition-colors">
            <Download className="w-4 h-4" /> Export_Log
          </button>
        </div>

        {/* Violations Table */}
        <TerminalWindow title="active_violations.csv">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[10px]">
              <thead className="bg-primary/10 uppercase font-bold text-primary border-b border-primary/30">
                <tr>
                  <th className="px-4 py-3">Asset Source</th>
                  <th className="px-4 py-3">Platform</th>
                  <th className="px-4 py-3">URL</th>
                  <th className="px-4 py-3">AI_Match</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Detected</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/10">
                {filteredViolations.map((v) => (
                  <tr key={v.id} className="border-b border-primary/10 text-[10px] uppercase group hover:bg-primary/5 transition-colors">
                    <td className="py-4 px-4 font-bold">{v.asset_name}</td>
                    <td className="py-4 px-4 text-primary/70">{v.platform}</td>
                    <td className="py-4 px-4">
                      <a href={v.infringing_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate max-w-[200px] block">
                        {v.infringing_url}
                      </a>
                    </td>
                    <td className={`py-4 px-4 font-bold ${v.confidence > 90 ? "text-red-500" : "text-yellow-500"}`}>
                      {v.confidence}%
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 border ${v.status === 'ACTIVE' ? 'border-red-500/50 text-red-500' : 'border-primary/50 text-primary'}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-primary/50">{v.detected_at}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleTakedown(v.id)}
                          className="p-1 border border-primary/30 hover:border-primary hover:bg-primary hover:text-black" 
                          title="Generate DMCA"
                        >
                          <FileText className="w-3 h-3" />
                        </button>
                        {v.status === 'ACTIVE' && (
                          <button 
                            onClick={() => handleResolve(v.id)}
                            className="p-1 border border-primary/30 hover:border-primary hover:bg-primary hover:text-black" 
                            title="Mark Resolved"
                          >
                            <Gavel className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TerminalWindow>
      </div>
    </div>
  );
}
