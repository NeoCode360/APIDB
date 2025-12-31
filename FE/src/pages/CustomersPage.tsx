import React, { useState } from 'react';
import { UserPlus, Search, Filter, ChevronRight } from 'lucide-react';
import { Card, Badge } from '../components/common/Primitives';
import { CustomerProfileView } from '../components/details/CustomerProfileView';
import { CUSTOMERS } from '../data/mockData';
import { Customer } from '../types';

export const CustomersPage: React.FC = () => {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredCustomers = CUSTOMERS.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.region.toLowerCase().includes(searchTerm.toLowerCase()));

  if (selectedCustomer) {
    return <CustomerProfileView customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end gap-4">
        <div><h1 className="text-2xl font-bold text-slate-900">Customer Registry</h1><p className="text-slate-500">Manage onboarded clients.</p></div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2"><UserPlus size={18}/> Onboard Customer</button>
      </div>
      <Card className="overflow-hidden">
         <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex gap-4">
            <div className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input type="text" placeholder="Search customers..." className="pl-9 pr-4 py-2 w-full text-sm bg-white border border-slate-200 rounded-lg" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/></div>
            <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Filter size={18}/></button>
         </div>
         <table className="w-full text-sm text-left">
           <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200"><tr><th className="px-6 py-4">Customer Name</th><th className="px-6 py-4">Region</th><th className="px-6 py-4">Type</th><th className="px-6 py-4">Contact</th><th className="px-6 py-4 text-right">Actions</th></tr></thead>
           <tbody className="divide-y divide-slate-100">
             {filteredCustomers.map((cust) => (
               <tr key={cust.id} className="hover:bg-slate-50 cursor-pointer group" onClick={() => setSelectedCustomer(cust)}>
                 <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs group-hover:bg-blue-100 group-hover:text-blue-600">{cust.name.charAt(0)}</div><span className="font-medium text-slate-900">{cust.name}</span></div></td>
                 <td className="px-6 py-4 text-slate-600">{cust.region}</td>
                 <td className="px-6 py-4"><Badge status="neutral" text={cust.type}/></td>
                 <td className="px-6 py-4 text-slate-500">{cust.contact}</td>
                 <td className="px-6 py-4 text-right"><ChevronRight size={16} className="text-slate-300 inline-block group-hover:text-blue-500"/></td>
               </tr>
             ))}
           </tbody>
         </table>
      </Card>
    </div>
  );
};