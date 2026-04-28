"use client";
import React from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { 
  ShieldAlert, 
  Eye, 
  FileText, 
  TrendingUp, 
  Globe, 
  Crosshair 
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid
} from "recharts";
import { useAuth } from "@/context/AuthContext";
import { fetchAnalytics } from "@/lib/api";

const stats = [
  { label: "Assets Protected", value: "4,291", icon: Eye, color: "text-primary" },
  { label: "Detected Violations", value: "128", icon: ShieldAlert, color: "text-red-500" },
  { label: "Notices Issued", value: "84", icon: FileText, color: "text-yellow-500" },
  { label: "Protection Rate", value: "98.2%", icon: TrendingUp, color: "text-primary" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function loadData() {
      if (!user) return;
      try {
        setLoading(true);
        const analytics = await fetchAnalytics(user.uid);
        setData(analytics);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [user]);

  if (loading) return <div className="text-primary animate-pulse">INITIALIZING_DASHBOARD_DATA...</div>;
  if (error) return <div className="text-red-500">ERROR: {error}</div>;

  const dashboardStats = [
    { label: "Assets Protected", value: data?.total_assets || 0, icon: Eye, color: "text-primary" },
    { label: "Detected Violations", value: data?.total_violations || 0, icon: ShieldAlert, color: "text-red-500" },
    { label: "Resolved Cases", value: data?.resolved_violations || 0, icon: FileText, color: "text-yellow-500" },
    { label: "Protection Active", value: "99.9%", icon: TrendingUp, color: "text-primary" },
  ];

  // Map platform breakdown to chart data
  const chartData = data?.platform_breakdown ? Object.entries(data.platform_breakdown).map(([name, value]) => ({
    name: name.toUpperCase(),
    value
  })) : [
    { name: "WEB", value: 0 },
    { name: "SOC", value: 0 },
    { name: "P2P", value: 0 },
  ];
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tighter uppercase flex items-center gap-2">
          <Crosshair className="w-8 h-8" />
          System Overview
        </h2>
        <p className="text-primary/60 text-xs">
          Scanning global networks for unauthorized media propagation...
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="terminal-border bg-primary/5 p-4 flex flex-col gap-2 group hover:bg-primary/10 transition-colors">
            <div className="flex justify-between items-start">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-[10px] text-primary/30 uppercase font-bold tracking-widest">LIVE_FEED</span>
            </div>
            <div className="text-2xl font-bold tabular-nums">{stat.value}</div>
            <div className="text-[10px] text-primary/60 uppercase font-medium">{stat.label}</div>
            <div className="mt-2 h-1 w-full bg-primary/20">
              <div className="h-full bg-primary w-2/3 animate-[pulse_2s_infinite]" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <TerminalWindow title="propagation_trends.dat" className="lg:col-span-2 h-[400px]">
          <div className="w-full h-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#003b00" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#00ff41" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#00ff41" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#000", border: "1px solid #00ff41", borderRadius: "0" }}
                  itemStyle={{ color: "#00ff41", fontSize: "10px", fontWeight: "bold" }}
                />
                <Line 
                  type="stepAfter" 
                  dataKey="value" 
                  stroke="#00ff41" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: "#00ff41", strokeWidth: 0 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TerminalWindow>

        <TerminalWindow title="global_threat_map.log" className="h-[400px]">
          <div className="flex flex-col gap-4">
            <div className="p-4 border border-primary/30 bg-primary/5 flex items-center gap-4">
              <Globe className="w-8 h-8 text-primary animate-spin-slow" />
              <div>
                <div className="text-xs font-bold uppercase">Scanning Asia-Pacific</div>
                <div className="text-[10px] text-primary/50">Nodes active: 124/124</div>
              </div>
            </div>
            
            <div className="space-y-3 mt-4 overflow-y-auto max-h-[250px] pr-2 custom-scrollbar">
              {data?.recent_violations?.length > 0 ? data.recent_violations.map((v: any) => (
                <div key={v.id} className="flex justify-between items-center text-[10px] border-b border-primary/10 pb-2 uppercase group hover:bg-primary/5">
                  <div className="flex flex-col">
                    <span className="text-primary font-bold">{v.asset_name.slice(0, 20)}...</span>
                    <span className="text-primary/50 text-[8px]">{v.location?.city || "Unknown Location"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary/70">{v.platform}</span>
                    <span className={`font-bold ${v.status === 'ACTIVE' ? 'text-red-500' : 'text-primary'}`}>
                      [ {v.status} ]
                    </span>
                  </div>
                </div>
              )) : (
                <div className="text-[10px] text-primary/30 text-center py-8">NO_RECENT_THREATS_DETECTED</div>
              )}
            </div>
            
            <button className="mt-auto w-full py-2 border border-primary text-[10px] uppercase font-bold hover:bg-primary hover:text-black transition-colors">
              Refresh Node Cluster
            </button>
          </div>
        </TerminalWindow>
      </div>
    </div>
  );
}
