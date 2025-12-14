import React, { useState } from 'react';
import { Search, Filter, Download, Plus, MapPin, Globe, Phone, MoreHorizontal, Loader2 } from 'lucide-react';
import { Lead, LeadStatus } from '../types';

const MOCK_LEADS: Lead[] = [
  { id: '1', businessName: 'Le Petit Bistro', industry: 'Restaurant', location: 'Montreal, QC', contactName: 'Jean Dupont', email: 'jean@bistro.ca', score: 85, status: LeadStatus.NEW, source: 'Google Maps' },
  { id: '2', businessName: 'Elite Spa & Wellness', industry: 'Health & Beauty', location: 'Toronto, ON', contactName: 'Sarah Miller', email: 'info@elitespa.com', score: 92, status: LeadStatus.QUALIFIED, source: 'Instagram' },
  { id: '3', businessName: 'TechFlow Solutions', industry: 'Software', location: 'Vancouver, BC', contactName: 'Mike Chen', email: 'mike@techflow.io', score: 65, status: LeadStatus.CONTACTED, source: 'LinkedIn' },
  { id: '4', businessName: 'Urban Dental Clinic', industry: 'Healthcare', location: 'Ottawa, ON', contactName: 'Dr. Emily Rose', email: 'contact@urbandental.ca', score: 78, status: LeadStatus.NEW, source: 'Google Maps' },
  { id: '5', businessName: 'Northern Lights Gym', industry: 'Fitness', location: 'Calgary, AB', contactName: 'Tom Green', email: 'gym@northern.ca', score: 45, status: LeadStatus.LOST, source: 'Facebook' },
];

const LeadEngine: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [isScraping, setIsScraping] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleScrape = () => {
    setIsScraping(true);
    // Simulate API delay
    setTimeout(() => {
      const newLead: Lead = {
        id: Math.random().toString(),
        businessName: 'Nouveau Café Mode',
        industry: 'Restaurant',
        location: 'Quebec City, QC',
        contactName: 'Unknown',
        email: 'info@cafemode.qc.ca',
        score: 88,
        status: LeadStatus.NEW,
        source: 'Google Maps'
      };
      setLeads([newLead, ...leads]);
      setIsScraping(false);
    }, 2500);
  };

  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.NEW: return 'bg-blue-100 text-blue-700';
      case LeadStatus.QUALIFIED: return 'bg-purple-100 text-purple-700';
      case LeadStatus.CONTACTED: return 'bg-amber-100 text-amber-700';
      case LeadStatus.CONVERTED: return 'bg-green-100 text-green-700';
      case LeadStatus.LOST: return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Lead Engine</h2>
          <p className="text-slate-500 mt-1">Manage and enrich your prospect database from multiple sources.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button 
            onClick={handleScrape}
            disabled={isScraping}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 font-medium text-sm shadow-sm transition-colors disabled:opacity-70"
          >
            {isScraping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            {isScraping ? 'Scraping Sources...' : 'Find New Leads'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search leads by name, location or industry..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg border border-slate-200">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Business Name</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Score</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Source</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.filter(l => l.businessName.toLowerCase().includes(searchTerm.toLowerCase())).map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{lead.businessName}</div>
                    <div className="text-xs text-slate-500">{lead.industry}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${lead.score > 80 ? 'bg-green-500' : lead.score > 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-700">{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {lead.location}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900">{lead.contactName}</div>
                    <div className="text-xs text-slate-500">{lead.email}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3 h-3 text-slate-400" />
                      {lead.source}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-600 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-200 text-xs text-slate-500 text-center">
          Showing {leads.length} leads
        </div>
      </div>
    </div>
  );
};

export default LeadEngine;
