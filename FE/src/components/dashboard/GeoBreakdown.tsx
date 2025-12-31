import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../common/Primitives';

const data = [
  { name: 'North America', value: 45 },
  { name: 'EMEA', value: 30 },
  { name: 'APAC', value: 20 },
  { name: 'LATAM', value: 5 },
];
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export const GeoBreakdown: React.FC = () => {
  return (
    <Card className="p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-slate-900 mb-2">Traffic by Region</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
              {data.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % 4]} />))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} itemStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 space-y-2">
        {data.map((region, idx) => (
          <div key={region.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % 4] }} />
              <span className="text-slate-600 truncate max-w-[120px]">{region.name}</span>
            </div>
            <span className="font-medium text-slate-900">{region.value}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
};