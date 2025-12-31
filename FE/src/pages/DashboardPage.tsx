import React, { useState } from 'react';
import { KPIGrid, TrafficOverview, AlertsPanel, ApiList } from '../components/dashboard/DashboardWidgets';
// --- NEW ADDITION: Import Geo Widget ---
import { GeoBreakdown } from '../components/dashboard/GeoBreakdown';
// --- NEW ADDITION: Import Analysis Modals ---
import { TrafficAnalysisModal, LatencyAnalysisModal, ErrorAnalysisModal, CustomerAnalysisModal } from '../components/modals/DashboardModals';
import { AlertDetailModal } from '../components/modals/AlertDetailModal';
import { Alert, ApiProduct } from '../types';

interface DashboardProps {
  trafficData: any[];
  onSelectApi: (api: ApiProduct) => void;
}

export const DashboardPage: React.FC<DashboardProps> = ({ trafficData, onSelectApi }) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handleCloseModal = () => {
    setActiveModal(null);
    setSelectedAlert(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div><h1 className="text-2xl font-bold text-slate-900">Platform Overview</h1><p className="text-slate-500">Real-time performance monitoring.</p></div>
        <div className="flex gap-2"><span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium border border-emerald-200"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Systems Operational</span></div>
      </div>
      
      {/* KPIGrid now triggers the modals via setActiveModal */}
      <KPIGrid 
        onTrafficClick={() => setActiveModal('traffic')} 
        onLatencyClick={() => setActiveModal('latency')} 
        onErrorClick={() => setActiveModal('errors')} 
        onCustomerClick={() => setActiveModal('customers')} 
      />

      {/* --- NEW ADDITION: Modals Conditional Rendering --- */}
      {selectedAlert && <AlertDetailModal alert={selectedAlert} onClose={handleCloseModal} />}
      {activeModal === 'traffic' && <TrafficAnalysisModal onClose={handleCloseModal} />}
      {activeModal === 'latency' && <LatencyAnalysisModal onClose={handleCloseModal} />}
      {activeModal === 'errors' && <ErrorAnalysisModal onClose={handleCloseModal} />}
      {activeModal === 'customers' && <CustomerAnalysisModal onClose={handleCloseModal} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2"><TrafficOverview data={trafficData} /></div>
        <div className="lg:col-span-1"><AlertsPanel onSelectAlert={setSelectedAlert} /></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2"><ApiList onSelectApi={onSelectApi} /></div>
         {/* --- NEW ADDITION: Render Geo Widget --- */}
         <div className="lg:col-span-1 h-full"><GeoBreakdown /></div>
      </div>
    </div>
  );
};