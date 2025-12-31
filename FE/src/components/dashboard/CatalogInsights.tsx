import React from 'react';
import { Activity, TrendingUp, Archive, BarChart4, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ApiProduct } from '../../types';

interface Props {
  apis: ApiProduct[];
  onSelect: (api: ApiProduct) => void;
}

export const CatalogInsights: React.FC<Props> = ({ apis, onSelect }) => {
  // Logic to find specific APIs for the highlights
  const topApi = apis.find(a => a.name.includes('Payments') && a.version === '2.4.0') || apis[0];
  const trendingApi = apis.find(a => a.name === 'KYC Verification') || apis[2];
  const lowUsageApi = apis.find(a => a.status === 'Retired' || a.status === 'Deprecated') || apis[apis.length - 1];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Most Active Card */}
      <div onClick={() => onSelect(topApi)} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-blue-300 transition-colors group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity"><Activity size={64} className="text-blue-600" /></div>
        <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><BarChart4 size={20} /></div>
            <div className="text-sm font-medium text-slate-500">Most Active (24h)</div>
        </div>
        <div className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors relative z-10">{topApi.name} <span className="text-slate-400 text-sm font-normal">v{topApi.version}</span></div>
        <div className="mt-2 flex items-center gap-2 text-xs relative z-10"><span className="font-mono font-bold text-slate-700">14.2M Requests</span><span className="text-emerald-600 flex items-center bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100"><ArrowUpRight size={12} /> 12%</span></div>
      </div>

      {/* Fastest Growing Card */}
      <div onClick={() => onSelect(trendingApi)} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-purple-300 transition-colors group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity"><TrendingUp size={64} className="text-purple-600" /></div>
        <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><TrendingUp size={20} /></div>
            <div className="text-sm font-medium text-slate-500">Fastest Growing (7d)</div>
        </div>
        <div className="font-bold text-slate-900 text-lg group-hover:text-purple-600 transition-colors relative z-10">{trendingApi.name} <span className="text-slate-400 text-sm font-normal">v{trendingApi.version}</span></div>
        <div className="mt-2 flex items-center gap-2 text-xs relative z-10"><span className="font-mono font-bold text-slate-700">2.1k New Subs</span><span className="text-purple-600 flex items-center bg-purple-50 px-1.5 py-0.5 rounded border border-purple-100"><ArrowUpRight size={12} /> 28%</span></div>
      </div>

      {/* Low Usage Card */}
      <div onClick={() => onSelect(lowUsageApi)} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-amber-300 transition-colors group relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity"><Archive size={64} className="text-amber-600" /></div>
        <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Archive size={20} /></div>
            <div className="text-sm font-medium text-slate-500">Low Usage / Idle (30d)</div>
        </div>
        <div className="font-bold text-slate-900 text-lg group-hover:text-amber-600 transition-colors relative z-10">{lowUsageApi.name} <span className="text-slate-400 text-sm font-normal">v{lowUsageApi.version}</span></div>
        <div className="mt-2 flex items-center gap-2 text-xs relative z-10"><span className="font-mono font-bold text-slate-700">&lt; 500 Requests</span><span className="text-rose-600 flex items-center bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100"><ArrowDownRight size={12} /> 5%</span></div>
      </div>
    </div>
  );
};