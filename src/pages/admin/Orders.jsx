import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { StatusBadge, SearchBar } from '../../components/ui/UIKit';

const STATUS_TABS = ['All','Order Placed','Packed','Dispatched','Out for Delivery','Delivered','Cancelled'];

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const filtered = orders
    .filter(o => activeTab === 'All' || o.status === activeTab)
    .filter(o => !search || o.id.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase()))
    .filter(o => !dateFilter || o.date === dateFilter);

  const revenue = filtered.reduce((a, o) => a + o.total, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">📋 All Orders</h1>
        <p className="text-slate-500">{orders.length} total orders across all cities</p>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Order Placed','bg-amber-50 text-amber-700'],['Packed','bg-blue-50 text-blue-700'],
          ['Delivered','bg-brand-50 text-brand-700'],['Cancelled','bg-red-50 text-red-700'],
        ].map(([status, cls]) => (
          <button key={status} onClick={() => setActiveTab(status)}
            className={`rounded-2xl p-4 text-left transition-all border ${cls} ${activeTab === status ? 'border-current shadow-sm' : 'border-transparent'}`}
          >
            <p className="text-2xl font-bold">{orders.filter(o => o.status === status).length}</p>
            <p className="text-xs font-semibold mt-0.5">{status}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 overflow-x-auto hide-scrollbar pb-1">
        {STATUS_TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-3 py-1.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${activeTab === t ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
          >{t}</button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row gap-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Order ID or customer name..."/>
          <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand-400 bg-white"
          />
          <div className="text-sm font-bold text-brand-700 flex items-center whitespace-nowrap">
            Total: ₹{revenue.toLocaleString()}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-100 bg-white">
              <tr>{['Order ID','Customer','Area','City','Date','Items','Total','Status','Action'].map(h => <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.slice(0, 60).map(o => (
                <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-slate-900">{o.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{o.customer}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{o.area}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{o.city}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{o.date}</td>
                  <td className="px-4 py-3 text-slate-500">{o.itemCount}</td>
                  <td className="px-4 py-3 font-bold text-brand-700">₹{o.total}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status}/></td>
                  <td className="px-4 py-3">
                    <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 outline-none focus:border-brand-400 bg-white"
                    >
                      {['Order Placed','Packed','Dispatched','Out for Delivery','Delivered','Cancelled'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 text-center">
          Showing {Math.min(60, filtered.length)} of {filtered.length} orders
        </div>
      </div>
    </div>
  );
}
