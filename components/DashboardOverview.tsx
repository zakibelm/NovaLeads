import React from 'react';
import { ArrowUpRight, ArrowDownRight, Users, MessageSquare, Zap, DollarSign } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', leads: 40, rev: 2400 },
  { name: 'Tue', leads: 30, rev: 1398 },
  { name: 'Wed', leads: 20, rev: 9800 },
  { name: 'Thu', leads: 27, rev: 3908 },
  { name: 'Fri', leads: 18, rev: 4800 },
  { name: 'Sat', leads: 23, rev: 3800 },
  { name: 'Sun', leads: 34, rev: 4300 },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; isPositive: boolean; icon: React.ReactNode }> = ({ title, value, trend, isPositive, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {trend}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Platform Overview</h2>
        <div className="flex gap-2">
            <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded border border-indigo-400">Environment: Production</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Leads Generated" value="12,345" trend="+12.5%" isPositive={true} icon={<Users className="w-5 h-5" />} />
        <StatCard title="Content Published" value="843" trend="+5.2%" isPositive={true} icon={<MessageSquare className="w-5 h-5" />} />
        <StatCard title="Active Campaigns" value="24" trend="-1.5%" isPositive={false} icon={<Zap className="w-5 h-5" />} />
        <StatCard title="Est. Revenue" value="$45,290" trend="+18.2%" isPositive={true} icon={<DollarSign className="w-5 h-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Lead Acquisition Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ stroke: '#4f46e5', strokeWidth: 1 }}
                />
                <Area type="monotone" dataKey="leads" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Nova Brain Alerts</h3>
          <div className="space-y-4">
            {[
              { title: "Campaign 'Summer Sale' ended", time: "2h ago", type: "info" },
              { title: "Unusual scrape activity detected", time: "5h ago", type: "warning" },
              { title: "New high-value lead identified", time: "1d ago", type: "success" },
              { title: "API Quota reaching 80%", time: "1d ago", type: "warning" },
            ].map((alert, idx) => (
              <div key={idx} className="flex gap-3 items-start p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${alert.type === 'warning' ? 'bg-amber-500' : alert.type === 'success' ? 'bg-green-500' : 'bg-blue-500'}`} />
                <div>
                  <p className="text-sm font-medium text-slate-800">{alert.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
