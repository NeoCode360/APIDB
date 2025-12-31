import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, MapPin, Mail, Smartphone, Zap, ShieldCheck, Lock, FileBadge, 
  AlertTriangle, Copy, CheckCircle 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, Badge } from '../common/Primitives';
import { Customer } from '../../types';
import { generateTimeSeries } from '../../utils/helpers';

export const CustomerProfileView: React.FC<{ customer: Customer; onBack: () => void }> = ({ customer, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  // Mock details generation logic...
  const usageData = useMemo(() => generateTimeSeries(24, 1500, 300), []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-blue-600 transition-colors"><ArrowLeft size={20} /></button>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-sm">{customer.name.charAt(0)}</div>
          <div><h1 className="text-2xl font-bold text-slate-900">{customer.name}</h1><div className="flex items-center gap-3 text-sm text-slate-500 mt-1"><span className="flex items-center gap-1"><MapPin size={14}/> {customer.region}</span><span className="flex items-center gap-1"><Mail size={14}/> {customer.contact}</span><Badge status="neutral" text={`${customer.type} Plan`} /></div></div>
        </div>
      </div>
      <div className="border-b border-slate-200"><div className="flex gap-6">{['overview', 'applications', 'security'].map((tab) => (<button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-medium border-b-2 transition-colors capitalize ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>{tab}</button>))}</div></div>
      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in">
             <div className="lg:col-span-2 space-y-6">
                <Card className="p-6"><h3 className="font-bold text-slate-900 mb-4">Traffic Consumption (24h)</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={usageData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/><XAxis dataKey="time" hide/><YAxis hide/><Tooltip/><Area type="monotone" dataKey="value" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.1}/></AreaChart></ResponsiveContainer></div></Card>
             </div>
             <div className="lg:col-span-1 space-y-6"><Card className="p-5 border-l-4 border-amber-500"><h3 className="font-bold text-slate-900 mb-1 flex items-center gap-2"><AlertTriangle size={18} className="text-amber-500" /> Action Items</h3><div className="space-y-3 mt-4"><div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm"><div className="font-medium text-slate-800">Quarterly Review</div><div className="text-slate-500 text-xs mt-1">Scheduled for next Tuesday.</div></div></div></Card></div>
          </div>
        )}
        {/* Other tabs omitted for brevity but follow similar pattern */}
      </div>
    </div>
  );
};