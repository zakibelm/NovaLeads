import React from 'react';
import { GitMerge, Mail, MessageSquare, Phone, Clock, PlayCircle, PauseCircle } from 'lucide-react';

const CampaignHub: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Campaign Hub</h2>
          <p className="text-slate-500 mt-1">Orchestrate multi-channel automation workflows.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700">
          + New Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Campaign Card 1 */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4">
             <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide">
                <PlayCircle className="w-3 h-3" /> Active
             </span>
          </div>
          <h3 className="font-bold text-lg text-slate-900">Restaurant Revival</h3>
          <p className="text-sm text-slate-500 mb-6">Re-engagement for dormant dining leads.</p>

          <div className="space-y-4 relative">
             {/* Visual Flow Line */}
             <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200 -z-10" />

             <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white shadow-sm text-blue-600 z-0">
                    <Mail className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 border border-slate-100 p-2 rounded text-sm w-full">Day 1: Exclusive Offer Email</div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center border-2 border-white shadow-sm text-amber-600 z-0">
                    <Clock className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 border border-slate-100 p-2 rounded text-sm w-full">Wait 48 Hours</div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center border-2 border-white shadow-sm text-purple-600 z-0">
                    <MessageSquare className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 border border-slate-100 p-2 rounded text-sm w-full">Day 3: SMS Reminder + Menu Link</div>
             </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between text-xs font-medium text-slate-500">
             <span>Stats: 1,204 Enrolled</span>
             <span>Open Rate: 42%</span>
          </div>
        </div>

        {/* Campaign Card 2 */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden group opacity-80 hover:opacity-100 transition-opacity">
          <div className="absolute top-0 right-0 p-4">
             <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wide">
                <PauseCircle className="w-3 h-3" /> Paused
             </span>
          </div>
          <h3 className="font-bold text-lg text-slate-900">Salon Beauty Boost</h3>
          <p className="text-sm text-slate-500 mb-6">Instagram DM outreach for seasonal trends.</p>

          <div className="space-y-4 relative">
             <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200 -z-10" />

             <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center border-2 border-white shadow-sm text-pink-600 z-0">
                    <GitMerge className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 border border-slate-100 p-2 rounded text-sm w-full">Trigger: New Follower</div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white shadow-sm text-indigo-600 z-0">
                    <MessageSquare className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 border border-slate-100 p-2 rounded text-sm w-full">Send: Welcome + Portfolio Link</div>
             </div>
          </div>
          
           <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between text-xs font-medium text-slate-500">
             <span>Stats: 340 Enrolled</span>
             <span>Reply Rate: 15%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignHub;
