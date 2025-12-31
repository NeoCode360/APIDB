import React, { useState, useMemo } from 'react';
import { Search, Server, Clock, AlertOctagon } from 'lucide-react';
import { Card, Badge } from '../components/common/Primitives';
import { AlertDetailModal } from '../components/modals/AlertDetailModal';
import { ALERT_HISTORY } from '../data/mockData';
import { Alert } from '../types';

export const AlertsPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const filteredAlerts = useMemo(() => ALERT_HISTORY.filter(alert => filter === 'All' ? true : alert.type === filter.toLowerCase()), [filter]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-[calc(100vh-140px)] flex flex-col">
      <div className="flex flex-col justify-between items-start gap-4 shrink-0">
        <div><h1 className="text-2xl font-bold text-slate-900">Alerts & Incidents</h1><p className="text-slate-500">Comprehensive view of system health events.</p></div>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-2 rounded-lg border border-slate-200 shadow-sm shrink-0">
         <div className="flex gap-1">{['All', 'Critical', 'Warning', 'Info'].map((f) => (<button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${filter === f ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>{f}<span className={`text-xs px-1.5 py-0.5 rounded-full ${f === 'All' ? 'bg-slate-200 text-slate-600' : f === 'Critical' ? 'bg-rose-100 text-rose-700' : f === 'Warning' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{f === 'All' ? ALERT_HISTORY.length : ALERT_HISTORY.filter(a => a.type === f.toLowerCase()).length}</span></button>))}</div>
      </div>
      <Card className="flex-1 flex flex-col min-h-0 overflow-hidden shadow-sm border border-slate-200">
        <div className="flex-1 overflow-auto w-full">
            <table className="w-full text-sm text-left min-w-[1200px]">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200 sticky top-0 z-20 shadow-sm"><tr><th className="px-6 py-4">Status & Severity</th><th className="px-6 py-4">Alert Message</th><th className="px-6 py-4">Affected Service</th><th className="px-6 py-4">Time Detected</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAlerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => setSelectedAlert(alert)}>
                    <td className="px-6 py-4 whitespace-nowrap"><div className="flex flex-col gap-1 items-start"><Badge status={alert.status || 'Active'} text={alert.status || 'Active'} /><span className={`text-xs font-bold uppercase ${alert.type==='critical'?'text-rose-600':'text-amber-600'}`}>{alert.type}</span></div></td>
                    <td className="px-6 py-4"><div className="font-medium text-slate-900">{alert.message}</div></td>
                    <td className="px-6 py-4 whitespace-nowrap"><div className="flex items-center gap-2 text-slate-700"><Server size={14} className="text-slate-400"/> {alert.api}</div></td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-500"><div className="flex items-center gap-1"><Clock size={14}/> {alert.time}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
      </Card>
      {selectedAlert && <AlertDetailModal alert={selectedAlert} onClose={() => setSelectedAlert(null)} />}
    </div>
  );
};