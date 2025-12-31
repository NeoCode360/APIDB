import React, { useState, useMemo } from 'react';
import { DollarSign, Users, Receipt, AlertTriangle, Award, Layers, Package, ChevronUp, ChevronDown, Filter, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, Badge, StatCard } from '../components/common/Primitives';
import { RateConfigModal, InvoiceDetailModal } from '../components/modals/BillingModals';
import { TIER_CONFIG, APIS } from '../data/mockData';
import { ApiProduct } from '../types';

export const BillingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const [configuringApi, setConfiguringApi] = useState<ApiProduct | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);
  
  const revenueData = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    recurring: Math.floor(45000 + (i * 2000) + Math.random() * 5000),
    usage: Math.floor(15000 + (i * 1500) + Math.random() * 3000),
  })), []);

  const invoices = [
    { id: 'INV-2024-001', customer: 'FinTech Alpha', product: 'Payments API Product', amount: '$4,250.00', status: 'Paid', date: '2023-10-01', tier: 'Gold' },
    { id: 'INV-2024-002', customer: 'NeoBank Beta', product: 'Lending Suite Product', amount: '$1,200.00', status: 'Pending', date: '2023-10-05', tier: 'Silver' },
  ];

  const productGroups = useMemo(() => {
    const groups: Record<string, ApiProduct[]> = {};
    APIS.forEach(api => { if (!groups[api.productName]) groups[api.productName] = []; groups[api.productName].push(api); });
    return groups;
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
        <div><h1 className="text-2xl font-bold text-slate-900">Monetization & Billing</h1><p className="text-slate-500 mt-1">Manage API products, pricing tiers, and revenue streams.</p></div>
        <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
          {['overview', 'rate-cards', 'invoices'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 text-sm font-medium rounded-md transition-all capitalize ${activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{tab.replace('-', ' ')}</button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard title="Total Revenue (YTD)" value="$842,500" subtext="Recurring + Usage" trend="up" trendValue="18%" icon={DollarSign} status="good" />
            <StatCard title="Avg. Revenue Per User" value="$695.00" subtext="Monthly ARPU" trend="up" trendValue="5%" icon={Users} status="good" />
            <StatCard title="Active Subscriptions" value="1,245" subtext="Across all products" trend="up" trendValue="12" icon={Receipt} status="neutral" />
            <StatCard title="Pending Invoices" value="$12,450" subtext="3 Overdue" trend="down" trendValue="Risk High" icon={AlertTriangle} status="warning" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-6">
              <h3 className="font-bold text-slate-900 mb-6">Revenue Growth</h3>
              <div className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={revenueData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><Tooltip /><Legend /><Bar dataKey="recurring" name="Fixed Fees" stackId="a" fill="#3b82f6" /><Bar dataKey="usage" name="Usage Fees" stackId="a" fill="#10b981" /></BarChart></ResponsiveContainer></div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'rate-cards' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
           {/* Rate Cards Logic Truncated for brevity - maps TIER_CONFIG keys */}
           <Card className="overflow-hidden">
             <div className="divide-y divide-slate-100">
               {Object.keys(productGroups).map((groupName, idx) => (
                 <div key={idx} className="bg-white">
                    <div onClick={() => setExpandedGroup(expandedGroup === groupName ? null : groupName)} className="w-full flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50">
                       <div className="flex items-center gap-4"><div className="p-2 rounded-lg bg-slate-100 text-slate-500"><Layers size={20} /></div><div><h4 className="text-sm font-bold text-slate-900">{groupName}</h4></div></div>
                       {expandedGroup === groupName ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                    {expandedGroup === groupName && (
                      <div className="bg-slate-50 p-4 border-t border-slate-100">
                        {productGroups[groupName].map(api => (
                          <div key={api.id} className="flex justify-between p-2 border-b border-slate-200/50"><span>{api.name}</span><button onClick={() => setConfiguringApi(api)} className="text-blue-600 text-xs font-medium">Configure</button></div>
                        ))}
                      </div>
                    )}
                 </div>
               ))}
             </div>
           </Card>
        </div>
      )}

      {activeTab === 'invoices' && (
        <Card className="overflow-hidden">
           <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200"><tr><th className="px-6 py-4">Invoice ID</th><th className="px-6 py-4">Customer</th><th className="px-6 py-4">Amount</th><th className="px-6 py-4">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100">{invoices.map((inv) => (<tr key={inv.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedInvoice(inv)}><td className="px-6 py-4 font-mono text-xs">{inv.id}</td><td className="px-6 py-4">{inv.customer}</td><td className="px-6 py-4 font-bold">{inv.amount}</td><td className="px-6 py-4"><Badge status={inv.status.toLowerCase()} text={inv.status} /></td></tr>))}</tbody>
           </table>
        </Card>
      )}

      {configuringApi && <RateConfigModal api={configuringApi} onClose={() => setConfiguringApi(null)} />}
      {selectedInvoice && <InvoiceDetailModal invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />}
    </div>
  );
};