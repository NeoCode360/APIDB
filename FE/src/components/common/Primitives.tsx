import React from 'react';
import { X, CalendarX2, ArrowUpRight, ArrowDownRight, LucideIcon } from 'lucide-react';

// --- Card ---
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = "", ...props }) => (
  <div className={`bg-white rounded-lg border border-slate-200 shadow-sm ${className}`} {...props}>
    {children}
  </div>
);

// --- Badge ---
interface BadgeProps {
  status?: string;
  text?: string;
}
export const Badge: React.FC<BadgeProps> = ({ status, text }) => {
  const s = status?.toLowerCase() || 'neutral';
  let cls = 'bg-slate-100 text-slate-600'; 
  if (['active', 'success', 'resolved', 'valid', 'stable', 'paid'].includes(s)) cls = 'bg-emerald-100 text-emerald-800';
  else if (['warning', 'legacy', 'expiring soon', 'pending'].includes(s)) cls = 'bg-amber-100 text-amber-800';
  else if (['critical', 'error', 'expired', 'suspended', 'deprecated', 'overdue'].includes(s)) cls = 'bg-rose-100 text-rose-800';
  else if (['info', 'acknowledged'].includes(s)) cls = 'bg-blue-100 text-blue-800';
  
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${cls}`}>
      {text || status}
    </span>
  );
};

// --- ExpiryTag ---
export const ExpiryTag: React.FC<{ date?: string }> = ({ date }) => {
  if (!date) return null;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-rose-50 text-rose-700 border border-rose-100 whitespace-nowrap">
      <CalendarX2 size={10} />
      Exp: {date}
    </span>
  );
};

// --- StatCard ---
interface StatCardProps {
  title: string;
  value: string;
  subtext?: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  icon: LucideIcon;
  status?: 'good' | 'warning' | 'critical' | 'neutral';
  clickable?: boolean;
  onClick?: () => void;
}
export const StatCard: React.FC<StatCardProps> = ({ title, value, subtext, trend, trendValue, icon: Icon, status = "neutral", onClick, clickable }) => (
  <Card className={`p-5 ${clickable ? 'cursor-pointer hover:border-blue-300 transition-colors group' : ''}`} onClick={onClick}>
    <div className="flex justify-between items-start mb-2">
      <div className={`p-2 bg-slate-50 rounded-lg ${clickable ? 'group-hover:bg-blue-50 group-hover:text-blue-600' : 'text-slate-500'}`}>
        <Icon size={20} className={clickable ? 'text-slate-500 group-hover:text-blue-600' : 'text-slate-500'} />
      </div>
      {trend && (
        <div className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
          {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trendValue}
        </div>
      )}
    </div>
    <div className="mt-2">
      <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
      <div className="text-2xl font-bold text-slate-900 mt-1">{value}</div>
      {subtext && <div className="text-xs text-slate-400 mt-1">{subtext}</div>}
    </div>
    <div className={`mt-3 h-1 w-full rounded-full ${status === 'critical' ? 'bg-rose-500' : status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
  </Card>
);

// --- ModalContainer ---
interface ModalContainerProps {
  title: string;
  icon: LucideIcon;
  onClose: () => void;
  children: React.ReactNode;
}
export const ModalContainer: React.FC<ModalContainerProps> = ({ title, icon: Icon, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
    <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Icon className="text-blue-600" size={24} />
            {title}
          </h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
          <X size={20} />
        </button>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  </div>
);