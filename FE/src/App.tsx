import React, { useState, useMemo } from 'react';
import { Menu, Filter } from 'lucide-react';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { CatalogPage } from './pages/CatalogPage';
import { CustomersPage } from './pages/CustomersPage';
import { BillingPage } from './pages/BillingPage';
import { AlertsPage } from './pages/AlertsPage';
import { GeoTrafficPage } from './pages/GeoTrafficPage';
import { DetailView } from './components/details/ApiDetailView';
import { AlertDetailModal } from './components/modals/AlertDetailModal';
import { generateTimeSeries } from './utils/helpers';
import { ApiProduct, Alert } from './types';

export default function App() {
  // State Management
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedApi, setSelectedApi] = useState<ApiProduct | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  
  // Data Generation
  const trafficData = useMemo(() => generateTimeSeries(24, 4000, 800), []);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedApi(null); // Reset detail view on page navigation
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* Global Alert Modal (Overlay) */}
      {selectedAlert && (
        <AlertDetailModal alert={selectedAlert} onClose={() => setSelectedAlert(null)} />
      )}

      {/* Navigation Sidebar */}
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={handlePageChange} 
        isOpen={isSidebarOpen} 
      />

      {/* Main Layout */}
      <main className="flex-1 min-w-0 overflow-y-auto h-screen">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
             <button 
               className="lg:hidden p-2 hover:bg-slate-100 rounded-md" 
               onClick={() => setSidebarOpen(!isSidebarOpen)}
             >
               <Menu size={20} />
             </button>
             <h2 className="font-semibold text-slate-700 hidden sm:block capitalize">
               {currentPage === 'geo' ? 'Geo Traffic' : currentPage} 
               {selectedApi && ` / ${selectedApi.name}`} 
             </h2>
          </div>
          <div className="flex items-center gap-3">
             <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-full border border-transparent hover:border-slate-200 transition-all">
               <Filter size={18} />
             </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          
          {/* Dashboard Route */}
          {currentPage === 'dashboard' && (
            selectedApi ? (
              <DetailView api={selectedApi} onClose={() => setSelectedApi(null)} />
            ) : (
              <DashboardPage 
                trafficData={trafficData} 
                onSelectApi={setSelectedApi} 
              />
            )
          )}

          {/* Catalog Route */}
          {currentPage === 'catalog' && (
             selectedApi ? (
              <DetailView api={selectedApi} onClose={() => setSelectedApi(null)} />
            ) : (
              // Passing onSelectApi here allows App to control the detail view state
              <CatalogPage onSelectApi={setSelectedApi} />
            )
          )}

          {/* Customers Route (Self-contained drill-down) */}
          {currentPage === 'customers' && <CustomersPage />}

          {/* Geo Traffic Route */}
          {currentPage === 'geo' && <GeoTrafficPage />}

          {/* Billing Route */}
          {currentPage === 'billing' && <BillingPage />}

          {/* Alerts Route */}
          {currentPage === 'alerts' && <AlertsPage />}

        </div>
      </main>
    </div>
  );
}