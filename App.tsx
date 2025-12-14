import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import LeadEngine from './components/LeadEngine';
import ContentLab from './components/ContentLab';
import CampaignHub from './components/CampaignHub';
import { Bell, User, Search } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'leads':
        return <LeadEngine />;
      case 'content':
        return <ContentLab />;
      case 'campaigns':
        return <CampaignHub />;
      case 'analytics':
        return <div className="p-10 text-center text-slate-500">Analytics Module Loading... (Not implemented in prototype)</div>;
      case 'security':
        return <div className="p-10 text-center text-slate-500">Security Audit Logs... (Not implemented in prototype)</div>;
      case 'settings':
        return <div className="p-10 text-center text-slate-500">Platform Settings... (Not implemented in prototype)</div>;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="ml-64 flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 px-8 flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-4 flex-1">
             <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Global search..." 
                  className="w-full pl-9 pr-4 py-1.5 rounded-full bg-slate-100 border-none text-sm focus:ring-2 focus:ring-indigo-500"
                />
             </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-slate-900">Alex Admin</p>
                <p className="text-xs text-slate-500">NovaMedia Corp</p>
              </div>
              <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 overflow-y-auto flex-1">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
