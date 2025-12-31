import React, { useState, useMemo } from 'react';
import { Search, Archive, Package, Users } from 'lucide-react';
import { Badge, ExpiryTag } from '../components/common/Primitives';
import { DetailView } from '../components/details/ApiDetailView';
// --- NEW ADDITION: Import the Insights component ---
import { CatalogInsights } from '../components/dashboard/CatalogInsights';
import { APIS, ALERT_HISTORY } from '../data/mockData';
import { ApiProduct } from '../types';

export const CatalogPage: React.FC<{ onSelectApi?: (api: ApiProduct) => void }> = ({ onSelectApi }) => {
   const [filter, setFilter] = useState('All');
   const [selectedLocalApi, setSelectedLocalApi] = useState<ApiProduct | null>(null);
   const filteredApis = useMemo(() => APIS.filter(a => filter === 'All' ? true : filter === 'Active' ? !a.status.includes('Retired') : a.status.includes('Retired')), [filter]);

   const handleSelect = (api: ApiProduct) => {
     if (onSelectApi) onSelectApi(api);
     else setSelectedLocalApi(api);
   };

   if (selectedLocalApi) {
     return <DetailView api={selectedLocalApi} onClose={() => setSelectedLocalApi(null)} />;
   }

   return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col justify-between items-start gap-4">
         <div><h1 className="text-2xl font-bold text-slate-900">API Catalog</h1><p className="text-slate-500">Discover and manage banking services.</p></div>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
         <div className="flex gap-1">{['All', 'Active', 'Inactive'].map((f) => (<button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${filter === f ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>{f}<span className={`text-xs px-1.5 py-0.5 rounded-full ${f === 'All' ? 'bg-slate-200 text-slate-600' : f === 'Critical' ? 'bg-rose-100 text-rose-700' : f === 'Warning' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{f === 'All' ? ALERT_HISTORY.length : ALERT_HISTORY.filter(a => a.type === f.toLowerCase()).length}</span></button>))}</div>
         <div className="relative w-full sm:w-64"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input type="text" placeholder="Search services..." className="pl-9 pr-4 py-1.5 w-full text-sm bg-slate-50 border border-transparent rounded-md focus:bg-white focus:border-blue-500 focus:outline-none transition-all"/></div>
      </div>
      
      {/* --- NEW ADDITION: Render the Insights Component --- */}
      <CatalogInsights apis={APIS} onSelect={handleSelect} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {filteredApis.map(api => (
            <div key={api.id} onClick={() => handleSelect(api)} className={`group bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer flex flex-col h-full relative overflow-hidden ${api.status === 'Retired' ? 'opacity-75 bg-slate-50' : ''}`}>
               {api.expiryDate && <div className="absolute top-0 right-0 p-2"><ExpiryTag date={api.expiryDate} /></div>}
               <div className="flex justify-between items-start mb-4"><div className={`p-3 rounded-lg ${api.status === 'Retired' ? 'bg-slate-200 text-slate-500' : 'bg-blue-50 text-blue-600'}`}>{api.status === 'Retired' ? <Archive size={24} /> : <Package size={24} />}</div>{!api.expiryDate && <Badge status={api.status} text={api.status} />}</div>
               <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-blue-600 transition-colors flex items-center gap-2">{api.name}<span className="text-sm font-normal text-slate-400">v{api.version}</span></h3>
               <div className="text-xs text-slate-500 font-medium mb-3 uppercase tracking-wider">{api.category}</div>
               <p className="text-sm text-slate-600 mb-6 flex-1 line-clamp-3">{api.description}</p>
               <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm"><span className="text-slate-500 flex items-center gap-1"><Users size={14} /> {api.status === 'Retired' ? '0' : 12 + 2} Active Subs</span><span className="font-mono text-slate-400 text-xs">ID: {api.id.split('-')[1] || api.id}</span></div>
            </div>
         ))}
      </div>
    </div>
   );
};