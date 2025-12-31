import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, ArrowUpRight, CheckCircle, Zap, AlertTriangle, Globe, Terminal, 
  X, Copy, Eye, EyeOff, Key 
} from 'lucide-react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend, ReferenceLine, ComposedChart, Bar, PieChart as RePieChart, Pie, Cell, 
} from 'recharts';
import { Card, Badge, ExpiryTag } from '../common/Primitives';
import { generateTimeSeries, generateSubscriptions } from '../../utils/helpers';
import { ApiProduct, TierConfig } from '../../types';
import { TIER_CONFIG } from '../../data/mockData';

// --- Subscription Detail Component (Drill-down) ---
interface SubDetailProps {
  subscription: any;
  onClose: () => void;
}

export const SubscriptionDetail: React.FC<SubDetailProps> = ({ subscription, onClose }) => {
  const [showSecret, setShowSecret] = useState(false);
  const usageData = useMemo(() => generateTimeSeries(24, subscription.tier === 'Gold' ? 800 : 200, 50), [subscription]);
  const config = TIER_CONFIG[subscription.tier] as TierConfig;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
       <div className="flex items-center gap-2 mb-2"><button onClick={onClose} className="text-slate-500 hover:text-blue-600 flex items-center gap-1 text-sm font-medium transition-colors"><ArrowLeft size={16} /> Back to API Details</button></div>
       <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6"><div className="flex justify-between items-start"><div className="flex items-start gap-4"><div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xl">{subscription.customerName.charAt(0)}</div><div><h1 className="text-2xl font-bold text-slate-900">{subscription.customerName}</h1><div className="flex items-center gap-2 mt-1"><span className="text-slate-500 text-sm">Subscription ID: {subscription.id}</span><Badge status={subscription.status} text={subscription.status} /></div></div></div><div className="text-right"><div className="text-sm text-slate-500">Subscribed Plan</div><div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-bold mt-1 ${config.color}`}><div className={`w-2 h-2 rounded-full ${config.dot}`} />{subscription.tier} Tier</div></div></div></div>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-5"><div className="text-slate-500 text-sm mb-1">Usage (24h)</div><div className="text-2xl font-bold text-slate-900">{subscription.tier === 'Gold' ? '2.4M' : '450k'} <span className="text-xs text-slate-400 font-normal">reqs</span></div><div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden"><div className="bg-blue-500 h-full" style={{ width: subscription.tier === 'Gold' ? '25%' : '60%' }}></div></div><div className="flex justify-between text-xs text-slate-400 mt-2"><span>Used</span><span>{config.quota}</span></div></Card>
          <Card className="p-6"><h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Key size={18} className="text-slate-500" /> API Credentials</h3><div className="space-y-4"><div><label className="block text-xs font-medium text-slate-500 mb-1">Consumer Key</label><div className="flex gap-2"><code className="flex-1 bg-slate-50 border border-slate-200 rounded p-2 text-sm font-mono text-slate-700">7f8a9d1c-2b3e-4f5g...</code><button className="p-2 hover:bg-slate-100 rounded text-slate-500" title="Copy"><Copy size={16} /></button></div></div><div><label className="block text-xs font-medium text-slate-500 mb-1">Consumer Secret</label><div className="flex gap-2"><code className="flex-1 bg-slate-50 border border-slate-200 rounded p-2 text-sm font-mono text-slate-700">{showSecret ? '9a8b7c6d5e4f3g2h1i0j' : '••••••••••••••••••••••••'}</code><button onClick={() => setShowSecret(!showSecret)} className="p-2 hover:bg-slate-100 rounded text-slate-500" title={showSecret ? "Hide" : "Show"}>{showSecret ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></div></div></Card>
       </div>
    </div>
  );
};

// --- Main Detail View ---
interface DetailViewProps {
  api: ApiProduct;
  onClose: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({ api, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSub, setSelectedSub] = useState<any | null>(null);
  
  const mockHistory = useMemo(() => generateTimeSeries(24, 500, 100), []);
  const subscriptions = useMemo(() => generateSubscriptions(api.id), [api.id]);
  const mockLogs = [{ id: 'req-123', time: '14:23:01', method: 'POST', path: '/v2/payments', code: 429, client: 'FinTech Alpha', msg: 'Quota Exceeded' }];

  if (selectedSub) {
    return <SubscriptionDetail subscription={selectedSub} onClose={() => setSelectedSub(null)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'traffic': return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><Card className="p-6"><h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Zap size={18} className="text-amber-500"/> Spike Arrest Analysis</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={mockHistory}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="time"/><YAxis/><Tooltip/><Line type="monotone" dataKey="tps" stroke="#f59e0b" strokeWidth={2} dot={false}/></LineChart></ResponsiveContainer></div></Card></div>
          </div>
      );
      case 'errors': return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <Card className="p-6"><h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><Terminal size={18} className="text-slate-500"/> Recent Failed Requests</h3><table className="w-full text-sm text-left"><thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200"><tr><th className="px-4 py-2">Time</th><th className="px-4 py-2">Code</th><th className="px-4 py-2">Error</th></tr></thead><tbody className="divide-y divide-slate-100">{mockLogs.map(log=>(<tr key={log.id}><td className="px-4 py-3">{log.time}</td><td className="px-4 py-3 text-rose-600">{log.code}</td><td className="px-4 py-3">{log.msg}</td></tr>))}</tbody></table></Card>
          </div>
      );
      case 'consumers': return (
          <div className="space-y-6 animate-in fade-in duration-300">
             <Card className="overflow-hidden"><div className="p-6 border-b border-slate-100"><h3 className="font-bold text-slate-900">Consumer Health</h3></div><table className="w-full text-sm text-left"><thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200"><tr><th className="px-6 py-4">Customer</th><th className="px-6 py-4">Plan</th><th className="px-6 py-4">Status</th></tr></thead><tbody className="divide-y divide-slate-100">{subscriptions.map(sub=><tr key={sub.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedSub(sub)}><td className="px-6 py-4 font-medium text-slate-900">{sub.customerName}</td><td className="px-6 py-4"><span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${TIER_CONFIG[sub.tier]?.color}`}>{sub.tier}</span></td><td className="px-6 py-4"><Badge status={sub.status} /></td></tr>)}</tbody></table></Card>
          </div>
      );
      default: return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6"><h3 className="text-lg font-bold text-slate-900 mb-4">Volume & Latency</h3><div className="h-80"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={mockHistory}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="time"/><YAxis/><Tooltip/><Legend/><Bar dataKey="value" fill="#3b82f6"/><Line type="monotone" dataKey="latency" stroke="#f59e0b"/></ComposedChart></ResponsiveContainer></div></Card>
            </div>
            <div className="space-y-6"><Card className="p-6"><h3 className="font-bold mb-4">Top Consumers</h3>{subscriptions.slice(0,4).map(c=><div key={c.id} className="flex justify-between p-2 bg-slate-50 rounded mb-2"><span className="text-sm">{c.customerName}</span><span className="font-bold text-xs">{c.tier}</span></div>)}</Card></div>
          </div>
      );
    }
  };
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <div><div className="flex items-center gap-2 text-sm text-slate-500 mb-1"><button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1">Overview <span className="text-slate-300">/</span></button><span>{api.category}</span></div><h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">{api.name}<Badge status="neutral" text={`v${api.version}`}/><ExpiryTag date={api.expiryDate}/></h1></div>
        <div className="flex items-center gap-3"><button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><X size={20}/></button></div>
      </div>
      <div className="border-b border-slate-200 flex gap-6">{['overview', 'traffic', 'errors', 'consumers'].map(t => <button key={t} onClick={() => setActiveTab(t)} className={`pb-3 text-sm font-medium border-b-2 capitalize ${activeTab === t ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>{t}</button>)}</div>
      {renderContent()}
    </div>
  );
};