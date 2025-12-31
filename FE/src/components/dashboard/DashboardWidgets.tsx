import React from 'react';
import { 
  Activity, Clock, AlertTriangle, Users, ShieldAlert, Server, ChevronRight, Search 
} from 'lucide-react';
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, Badge, ExpiryTag, StatCard } from '../common/Primitives';
import { LIVE_ALERTS, APIS } from '../../data/mockData';
import { Alert, ApiProduct } from '../../types';

// --- KPIGrid ---
interface KPIGridProps {
  onTrafficClick: () => void;
  onLatencyClick: () => void;
  onErrorClick: () => void;
  onCustomerClick: () => void;
}
export const KPIGrid: React.FC<KPIGridProps> = ({ onTrafficClick, onLatencyClick, onErrorClick, onCustomerClick }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    <StatCard title="Total API Requests" value="48.2M" subtext="Last 24 hours" trend="up" trendValue="12.5%" icon={Activity} status="good" clickable={true} onClick={onTrafficClick} />
    <StatCard title="Avg. Global Latency" value="142ms" subtext="SLO Target: < 200ms" trend="down" trendValue="4ms improvement" icon={Clock} status="good" clickable={true} onClick={onLatencyClick} />
    <StatCard title="Error Rate (5xx)" value="0.04%" subtext="Within SLA limits (99.99%)" trend="up" trendValue="0.01%" icon={AlertTriangle} status="warning" clickable={true} onClick={onErrorClick} />
    <StatCard title="Active Customers" value="1,204" subtext="Unique consumers today" trend="up" trendValue="8 new" icon={Users} status="neutral" clickable={true} onClick={onCustomerClick} />
  </div>
);

// --- TrafficOverview (Chart) ---
export const TrafficOverview: React.FC<{ data: any[] }> = ({ data }) => (
  <Card className="p-6 mb-6">
    <div className="flex justify-between items-center mb-6">
      <div><h2 className="text-lg font-bold text-slate-900">Global Traffic Volume</h2><p className="text-sm text-slate-500">Request throughput vs. Error spikes</p></div>
      <div className="flex gap-2"><select className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-1 text-slate-600"><option>Last 24 Hours</option></select></div>
    </div>
    <div className="h-80 w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data}><defs><linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Area type="monotone" dataKey="value" stroke="#3b82f6" fill="url(#colorValue)" /></AreaChart></ResponsiveContainer></div>
  </Card>
);

// --- AlertsPanel ---
export const AlertsPanel: React.FC<{ onSelectAlert: (a: Alert) => void }> = ({ onSelectAlert }) => (
  <Card className="p-0 overflow-hidden h-full flex flex-col">
    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center"><h3 className="font-bold text-slate-900 flex items-center gap-2"><ShieldAlert size={18} className="text-slate-500" /> Live Alerts</h3><Badge status="warning" text={`${LIVE_ALERTS.length} Active`} /></div>
    <div className="flex-1 overflow-y-auto p-2 space-y-2">{LIVE_ALERTS.map(alert => (<div key={alert.id} onClick={() => onSelectAlert(alert)} className="p-3 bg-white border border-slate-100 rounded-lg hover:bg-slate-50 cursor-pointer group"><div className="flex justify-between mb-1"><span className={`text-xs font-bold uppercase px-1.5 py-0.5 rounded ${alert.type === 'critical' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'}`}>{alert.type}</span><span className="text-xs text-slate-400">{alert.time}</span></div><p className="text-sm font-medium">{alert.message}</p></div>))}</div>
  </Card>
);

// --- ApiList ---
export const ApiList: React.FC<{ onSelectApi: (api: ApiProduct) => void }> = ({ onSelectApi }) => (
  <Card className="overflow-hidden">
     <div className="p-4 border-b border-slate-100 flex items-center justify-between"><h3 className="font-bold text-slate-900">API Health & Performance</h3><div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input type="text" placeholder="Filter..." className="pl-9 pr-4 py-1.5 text-sm border border-slate-200 rounded-md w-64" /></div></div>
     <div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200"><tr><th className="px-4 py-3">API Name</th><th className="px-4 py-3">Version</th><th className="px-4 py-3">Requests</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th></tr></thead><tbody className="divide-y divide-slate-100">{APIS.map((api) => (<tr key={api.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => onSelectApi(api)}><td className="px-4 py-3 font-medium">{api.name}</td><td className="px-4 py-3"><div className="flex flex-col gap-1"><Badge status="neutral" text={`v${api.version}`} /><ExpiryTag date={api.expiryDate} /></div></td><td className="px-4 py-3 font-mono">{(Math.random() * 10).toFixed(1)}M</td><td className="px-4 py-3"><Badge status={api.status === 'Retired' ? 'critical' : 'success'} text={api.status} /></td><td className="px-4 py-3"><ChevronRight size={16} className="text-slate-400" /></td></tr>))}</tbody></table></div>
  </Card>
);