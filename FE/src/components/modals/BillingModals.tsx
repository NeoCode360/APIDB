import React, { useState, useMemo } from 'react';
import { Sliders, Package, Tag, Receipt, FileText } from 'lucide-react';
import { ModalContainer, Badge } from '../common/Primitives';
import { ApiProduct, TierConfig } from '../../types';
import { TIER_CONFIG, APIS } from '../../data/mockData';

export const RateConfigModal: React.FC<{ api: ApiProduct; onClose: () => void }> = ({ api, onClose }) => {
  const [useDefaults, setUseDefaults] = useState(true);
  
  return (
    <ModalContainer title={`Configure Rates: ${api.name}`} icon={Sliders} onClose={onClose}>
        <div className="space-y-6">
           <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-2"><Package size={16}/> <span>Parent Product:</span> <span className="font-bold text-slate-900">{api.productName}</span></div>
              <div className="flex items-center gap-2 text-sm text-slate-600"><Tag size={16}/> <span>API Version:</span> <span className="font-bold text-slate-900">{api.version}</span></div>
           </div>
           <div>
              <h3 className="font-bold text-slate-900 mb-4">Pricing & Quota Strategy</h3>
              <div className="flex items-center gap-3 mb-6 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                 <input type="checkbox" id="inherit" checked={useDefaults} onChange={(e) => setUseDefaults(e.target.checked)} className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"/>
                 <label htmlFor="inherit" className="text-sm font-medium text-slate-700 cursor-pointer select-none">Inherit defaults from {api.productName} (Recommended)</label>
              </div>
              <div className={`space-y-6 transition-opacity ${useDefaults ? 'opacity-50 pointer-events-none' : ''}`}>
                 <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Gold Tier Rate</label><input type="number" defaultValue="0.001" className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" /></div>
                    <div><label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Gold Tier Quota</label><input type="text" defaultValue="Unlimited" className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" /></div>
                 </div>
              </div>
           </div>
           <div className="pt-6 border-t border-slate-100 flex justify-end gap-3"><button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">Cancel</button><button onClick={onClose} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors">Save Configuration</button></div>
        </div>
    </ModalContainer>
  )
}

export const InvoiceDetailModal: React.FC<{ invoice: any; onClose: () => void }> = ({ invoice, onClose }) => {
  const items = useMemo(() => {
     const productApis = APIS.filter(a => a.productName === invoice.product);
     const tierConfig = TIER_CONFIG[invoice.tier] as TierConfig;
     const basePrice = tierConfig ? tierConfig.basePrice : 0;
     const totalStr = invoice.amount.replace(/[^0-9.-]+/g,"");
     const total = parseFloat(totalStr);
     let usageAmount = total - basePrice;
     if (usageAmount < 0) usageAmount = 0;

     const lineItems = [{ id: 'base', desc: `${invoice.tier} Tier Subscription (${invoice.product})`, usage: '1 Month', rate: `$${basePrice.toFixed(2)}`, cost: basePrice }];
     
     if (productApis.length > 0 && usageAmount > 0) {
        const perApi = usageAmount / productApis.length;
        productApis.forEach(api => {
           lineItems.push({ id: api.id, desc: `API Calls: ${api.name}`, usage: 'Usage est.', rate: '0.001', cost: perApi });
        });
     }
     return lineItems;
  }, [invoice]);

  const subtotal = items.reduce((sum, item) => sum + item.cost, 0);
  const tax = subtotal * 0.05;

  return (
    <ModalContainer title={`Invoice Details: ${invoice.id}`} icon={Receipt} onClose={onClose}>
        <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
               <div><div className="text-xs text-slate-500 uppercase font-bold">Customer</div><div className="text-sm font-medium text-slate-900">{invoice.customer}</div></div>
               <div><div className="text-xs text-slate-500 uppercase font-bold">Product</div><div className="text-sm font-medium text-slate-900">{invoice.product}</div></div>
               <div><div className="text-xs text-slate-500 uppercase font-bold">Status</div><div className="mt-1"><Badge status={invoice.status.toLowerCase()} text={invoice.status} /></div></div>
            </div>
            <div>
               <h4 className="font-bold text-slate-900 mb-3 text-sm">Line Items</h4>
               <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm text-left">
                     <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200"><tr><th className="px-4 py-2">Description</th><th className="px-4 py-2">Cost</th></tr></thead>
                     <tbody className="divide-y divide-slate-100">{items.map(item => (<tr key={item.id}><td className="px-4 py-3 text-slate-900 font-medium">{item.desc}</td><td className="px-4 py-3 text-slate-900 font-medium">${item.cost.toFixed(2)}</td></tr>))}</tbody>
                  </table>
               </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100"><button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors">Close</button><button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium flex items-center gap-2"><FileText size={16} /> Download PDF</button></div>
        </div>
    </ModalContainer>
  );
};