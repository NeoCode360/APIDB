import React, { useMemo } from 'react';
import { 
  Activity, Clock, AlertTriangle, Users, Server, ArrowUpRight, ArrowDownRight, 
  TrendingUp, Timer, Globe, AlertOctagon, UserPlus, ShieldAlert 
} from 'lucide-react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { ModalContainer, Badge } from '../common/Primitives';
import { generateTimeSeries } from '../../utils/helpers';

// --- TrafficAnalysisModal ---
export const TrafficAnalysisModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const topApis = [
    { name: 'Payments v2', volume: '14.2M', growth: 12 },
    { name: 'KYC Verification', volume: '8.5M', growth: 24 },
    { name: 'Card Issuance', volume: '6.1M', growth: 5 },
    { name: 'Account Balance', volume: '5.8M', growth: -2 },
    { name: 'FX Rates', volume: '3.4M', growth: 15 },
  ];

  return (
    <ModalContainer title="Traffic Analysis (24h)" icon={Activity} onClose={onClose}>
        <p className="text-sm text-slate-500 mb-6">Breakdown of request volume by API Service.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Server size={16} className="text-slate-400" /> Top APIs by Volume
            </h3>
            <div className="space-y-4">
              {topApis.map((api, idx) => (
                <div key={api.name} className="relative group">
                  <div className="flex justify-between items-center mb-1 text-sm relative z-10">
                    <span className="font-medium text-slate-700">{idx + 1}. {api.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-slate-600">{api.volume}</span>
                      <span className={`text-xs font-medium px-1.5 py-0.5 rounded flex items-center gap-0.5 ${api.growth > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {api.growth > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        {Math.abs(api.growth)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(parseFloat(api.volume) / 15) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Mocking the Insights section for brevity */}
          <div className="p-6 bg-slate-50 border border-slate-100 rounded-lg">
             <h4 className="text-sm font-bold text-slate-900 mb-3">Traffic Insights</h4>
             <div className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-lg">
                 <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><TrendingUp size={18} /></div>
                 <div>
                    <div className="text-sm font-medium text-slate-900">High Growth Segment</div>
                    <div className="text-xs text-slate-500 mt-1">LendFast Inc has increased traffic by 45% this week.</div>
                 </div>
             </div>
          </div>
        </div>
    </ModalContainer>
  );
};

// --- LatencyAnalysisModal ---
export const LatencyAnalysisModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const chartData = useMemo(() => generateTimeSeries(24, 120, 20), []);
  const slowestApis = [{ name: 'Loan Origination', method: 'POST', avg: '850ms', p99: '2.1s' }, { name: 'Fraud Check', method: 'POST', avg: '420ms', p99: '1.2s' }];

  return (
    <ModalContainer title="Global Latency Analysis" icon={Clock} onClose={onClose}>
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-900 mb-3">P99 vs P50 Latency Trend</h3>
        <div className="h-64 w-full bg-white border border-slate-100 rounded-lg p-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="p99" name="P99 Latency" stroke="#ef4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="value" name="Avg Latency" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2"><Timer size={16} className="text-slate-400" /> Slowest Endpoints</h3>
          <div className="space-y-3">
            {slowestApis.map((api) => (
              <div key={api.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div><div className="text-sm font-medium text-slate-900">{api.name}</div><div className="text-xs text-slate-500 bg-slate-200 px-1 rounded inline-block mt-1">{api.method}</div></div>
                <div className="text-right"><div className="text-sm font-bold text-rose-600">{api.avg}</div><div className="text-xs text-slate-400">P99: {api.p99}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2"><Globe size={16} className="text-slate-400" /> Regional Impact</h3>
          <div className="space-y-4">
             {[{ region: 'APAC (Singapore)', latency: '320ms', status: 'warning' }, { region: 'US East (N. Virginia)', latency: '45ms', status: 'good' }].map((r) => (
               <div key={r.region} className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0"><span className="text-sm text-slate-700">{r.region}</span><Badge status={r.status} text={r.latency} /></div>
             ))}
          </div>
        </div>
      </div>
    </ModalContainer>
  );
};

// --- ErrorAnalysisModal ---
export const ErrorAnalysisModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const errorData = useMemo(() => generateTimeSeries(24, 50, 10).map(d => ({ ...d, clientError: Math.floor(Math.random() * 40), serverError: Math.floor(Math.random() * 5) })), []);
  return (
    <ModalContainer title="Error Analysis" icon={AlertTriangle} onClose={onClose}>
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-900 mb-3">Error Volume (4xx vs 5xx)</h3>
        <div className="h-64 w-full bg-white border border-slate-100 rounded-lg p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={errorData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <Area type="monotone" stackId="1" dataKey="clientError" name="4xx (Client)" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
            <Area type="monotone" stackId="1" dataKey="serverError" name="5xx (Server)" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
           <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2"><AlertOctagon size={16} className="text-slate-400" /> Top Failing Services</h3>
           <div className="space-y-3">{[{ name: 'Legacy Auth', rate: '2.4%', reason: 'Timeout' }, { name: 'Card Issuance', rate: '1.1%', reason: 'Dependency' }].map((s) => (<div key={s.name} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg"><span className="font-medium text-slate-700 text-sm">{s.name}</span><div className="text-right"><span className="text-rose-600 font-bold text-sm block">{s.rate}</span><span className="text-xs text-slate-400">{s.reason}</span></div></div>))}</div>
        </div>
      </div>
    </ModalContainer>
  );
};

// --- CustomerAnalysisModal ---
export const CustomerAnalysisModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const chartData = useMemo(() => generateTimeSeries(14, 1200, 50), []);
  return (
    <ModalContainer title="Customer Engagement" icon={Users} onClose={onClose}>
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-900 mb-3">Daily Active Users (14 Days)</h3>
        <div className="h-64 w-full bg-white border border-slate-100 rounded-lg p-2"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Bar dataKey="value" name="Active Users" fill="#3b82f6" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
           <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2"><UserPlus size={16} className="text-slate-400" /> Recent Onboarding</h3>
           <div className="space-y-3">{[{ name: 'Alpha Ventures', plan: 'Gold', date: '2 hrs ago' }].map((c) => (<div key={c.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">{c.name.charAt(0)}</div><div><div className="text-sm font-medium text-slate-900">{c.name}</div><div className="text-xs text-slate-500">{c.date}</div></div></div><Badge status="neutral" text={c.plan} /></div>))}</div>
        </div>
        <div>
           <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2"><ShieldAlert size={16} className="text-slate-400" /> Churn Risk</h3>
           <div className="p-3 border border-slate-100 rounded-lg flex justify-between items-center"><span className="text-sm text-slate-700">Inactive &gt; 30 Days</span><span className="font-bold text-slate-900">14 Clients</span></div>
        </div>
      </div>
    </ModalContainer>
  );
};