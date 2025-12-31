import React from 'react';
import { ShieldAlert, Clock, Activity, Users, DollarSign, AlertOctagon, Terminal, Ticket } from 'lucide-react';
import { Alert } from '../../types';
import { ModalContainer, Card, Badge } from '../common/Primitives';

interface Props {
  alert: Alert;
  onClose: () => void;
}

export const AlertDetailModal: React.FC<Props> = ({ alert, onClose }) => {
  if (!alert) return null;
  return (
    <ModalContainer title={`Alert Detail: #${alert.id}`} icon={ShieldAlert} onClose={onClose}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className={`p-4 rounded-lg border-l-4 ${alert.type === 'critical' ? 'bg-rose-50 border-rose-500' : 'bg-blue-50 border-blue-500'}`}>
            <div className="flex items-center gap-2 mb-2"><Badge status={alert.type} text={alert.type.toUpperCase()} /><Badge status={alert.status} text={alert.status} /><span className="text-xs text-slate-500 ml-auto flex items-center gap-1"><Clock size={12} /> {alert.time}</span></div>
            <h3 className="text-lg font-bold text-slate-900">{alert.message}</h3>
            <p className="text-sm text-slate-600 mt-1">{alert.details?.description}</p>
          </div>
          <Card className="p-5 border border-purple-100 bg-purple-50/50">
            <h4 className="font-bold text-slate-900 mb-4">Business Impact</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-white border border-purple-100 rounded-lg"><div className="text-xs text-slate-500 mb-1">Business Risk</div><div className="text-sm font-medium">{alert.details?.impactAnalysis?.businessRisk || 'N/A'}</div></div>
                <div className="p-3 bg-white border border-purple-100 rounded-lg"><div className="text-xs text-slate-500 mb-1">Revenue Impact</div><div className="text-sm font-medium">{alert.details?.impactAnalysis?.revenueImpact || 'None'}</div></div>
            </div>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-5"><h4 className="font-bold mb-4 text-sm uppercase">Metrics Snapshot</h4><div className="font-medium text-blue-600 text-sm">{alert.details?.affectedClient || 'System'}</div></Card>
          <Card className="p-5 bg-slate-50"><h4 className="font-bold mb-3 text-sm">Actions</h4><button className="w-full py-2 bg-blue-600 text-white rounded text-sm font-medium flex items-center justify-center gap-2"><Ticket size={16} /> Create Incident</button></Card>
        </div>
      </div>
    </ModalContainer>
  );
};