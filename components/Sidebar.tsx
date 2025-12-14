import React from 'react';
import { LayoutDashboard, Users, PenTool, Zap, Shield, BarChart3, Settings, Bot } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'leads', label: 'Lead Engine', icon: Users },
    { id: 'content', label: 'Content Lab', icon: PenTool },
    { id: 'campaigns', label: 'Campaign Hub', icon: Zap },
    { id: 'analytics', label: 'Analytics AI', icon: BarChart3 },
    { id: 'security', label: 'Auth Shield', icon: Shield },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0 z-10 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="bg-indigo-600 p-2 rounded-lg">
            <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
            <h1 className="text-xl font-bold tracking-tight">NovaMedia</h1>
            <span className="text-xs text-slate-400 font-medium">Platform v1.0</span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 w-full px-3 py-3 rounded-lg hover:bg-slate-800 transition-colors ${activeTab === 'settings' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}>
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
