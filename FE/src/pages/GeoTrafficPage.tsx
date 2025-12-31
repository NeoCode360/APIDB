import React, { useState } from 'react';
import { Globe, ArrowUpRight, CheckCircle, Target } from 'lucide-react';
import { Card } from '../components/common/Primitives';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const GeoTrafficPage: React.FC = () => {
  const REGIONAL_STATS = [
      { region: 'North America', volume: 45, latency: 45, errors: 0.02, consumers: 450, growth: 12 },
      { region: 'EMEA', volume: 30, latency: 120, errors: 0.05, consumers: 320, growth: 5 },
      { region: 'APAC', volume: 20, latency: 320, errors: 0.8, consumers: 180, growth: 24 },
      { region: 'LATAM', volume: 5, latency: 410, errors: 1.2, consumers: 54, growth: 8 },
  ];
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-8">
       <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
          <div><h1 className="text-2xl font-bold text-slate-900">Geo Traffic & Market Intelligence</h1><p className="text-slate-500 mt-1">Regional performance analysis.</p></div>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REGIONAL_STATS.map((stat, idx) => (
             <Card key={stat.region} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-t-4" style={{borderTopColor: COLORS[idx % 4]}}>
                <div className="p-6">
                   <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                         <div className="p-2.5 bg-slate-50 rounded-xl text-slate-600 group-hover:bg-slate-100 transition-colors"><Globe size={24}/></div>
                         <div><h3 className="font-bold text-lg text-slate-900 leading-tight">{stat.region}</h3></div>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div>
                         <div className="flex justify-between text-xs mb-1.5"><span className="text-slate-500 font-medium uppercase tracking-wider">Traffic Share</span><span className="font-bold text-slate-900">{stat.volume}%</span></div>
                         <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-1000" style={{ width: `${stat.volume}%`, backgroundColor: COLORS[idx % 4] }} /></div>
                      </div>
                   </div>
                </div>
             </Card>
          ))}
       </div>
       <Card className="p-6 h-96">
          <ResponsiveContainer width="100%" height="100%">
             <BarChart data={REGIONAL_STATS} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="region" type="category" width={100} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="volume" name="Traffic Volume (M)" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={32}>
                   {REGIONAL_STATS.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % 4]} />))}
                </Bar>
             </BarChart>
          </ResponsiveContainer>
       </Card>
    </div>
  );
};