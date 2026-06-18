import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { SearchBar, StatusBadge } from '../../components/ui/UIKit';

export default function AdminFarmers() {
  const { farmers } = useStore();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [clusterFilter, setClusterFilter] = useState('All');

  const clusters = ['All', ...new Set(farmers.map(f => f.clusterName))];
  const filtered = farmers
    .filter(f => !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.primaryProduct.toLowerCase().includes(search.toLowerCase()))
    .filter(f => typeFilter === 'All' || f.type === typeFilter)
    .filter(f => clusterFilter === 'All' || f.clusterName === clusterFilter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">👨‍🌾 Farmer Directory</h1>
        <p className="text-slate-500">{farmers.length} registered farmers across Tamil Nadu</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Farmers', value: farmers.length, color: 'text-brand-700' },
          { label: 'Large Farmers', value: farmers.filter(f => f.type === 'Large').length, color: 'text-indigo-600' },
          { label: 'Verified', value: farmers.filter(f => f.bankVerified).length, color: 'text-blue-600' },
          { label: 'Avg Score', value: `${Math.round(farmers.reduce((a, f) => a + f.reliabilityScore, 0) / farmers.length)}%`, color: 'text-amber-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 text-center">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row gap-3 flex-wrap">
          <div className="flex-1 min-w-48">
            <SearchBar value={search} onChange={setSearch} placeholder="Search farmers..."/>
          </div>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand-400 bg-white"
          >
            <option value="All">All Types</option>
            <option value="Small">Small (less than 300kg)</option>
            <option value="Large">Large (300kg+, Direct Pickup)</option>
          </select>
          <select value={clusterFilter} onChange={e => setClusterFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand-400 bg-white"
          >
            {clusters.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-100 bg-white">
              <tr>{['Farmer','Location','Cluster','Primary Product','Capacity','Type','Reliability','Score','Verified'].map(h => <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.slice(0, 80).map(f => (
                <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-bold text-slate-900">{f.name}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{f.location}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{f.clusterName.split(' ')[0]}</td>
                  <td className="px-4 py-3 text-slate-700 font-medium">{f.primaryProduct}</td>
                  <td className="px-4 py-3 text-brand-700 font-bold">{f.totalCapacity} kg</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${f.type === 'Large' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                      {f.type === 'Large' ? '🚛 Large' : '📦 Small'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-slate-100 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full ${f.reliabilityScore >= 90 ? 'bg-brand-500' : f.reliabilityScore >= 80 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${f.reliabilityScore}%` }}/>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900">{f.reliabilityScore}%</td>
                  <td className="px-4 py-3">{f.bankVerified ? <span className="text-brand-600 font-bold text-xs">✅ Verified</span> : <span className="text-slate-400 text-xs">Pending</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 text-center">
          Showing {Math.min(80, filtered.length)} of {filtered.length} farmers
        </div>
      </div>
    </div>
  );
}
