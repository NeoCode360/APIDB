import React from 'react';
import { LayoutDashboard, Server, Users, Globe, CreditCard, ShieldAlert, Zap } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, isOpen }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'catalog', label: 'API Catalog', icon: Server },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'geo', label: 'Geo Traffic', icon: Globe },
    { id: 'billing', label: 'Monetization', icon: CreditCard },
    { id: 'alerts', label: 'Alerts & Incidents', icon: ShieldAlert },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
      <div className="h-16 flex items-center px-6 border-b border-slate-800 font-bold text-lg tracking-tight">
        <Zap className="text-blue-400 mr-2" size={20} />
        Nexus<span className="text-slate-400 font-light">Monitor</span>
      </div>
      <nav className="p-4 space-y-1">
        {navItems.map(item => (
          <button 
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentPage === item.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
};