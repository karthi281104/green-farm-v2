import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { StatusBadge, SearchBar } from '../../components/ui/UIKit';

const STATUS_TABS = ['All','Order Placed','Packed','Dispatched','Out for Delivery','Delivered','Cancelled'];

export default function WarehouseOrders() {
  const { orders, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = orders
    .filter(o => activeTab === 'All' || o.status === activeTab)
    .filter(o => o.id.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase()));

  const count = (status) => orders.filter(o => o.status === status).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">📋 Order Management</h1>
        <p className="text-slate-500">{orders.length} total orders in the system</p>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {STATUS_TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${activeTab === tab ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'}`}
          >
            {tab}
            {tab !== 'All' && <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === tab ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{count(tab)}</span>}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by order ID or customer..."/>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-100">
              <tr>
                {['Order ID','Customer','Area','Items','Total','Status','Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.slice(0, 50).map(o => (
                <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-bold text-slate-900 font-mono text-xs">{o.id}</td>
                  <td className="px-4 py-3 text-slate-700 font-medium">{o.customer}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{o.area}</td>
                  <td className="px-4 py-3 text-slate-500">{o.itemCount}</td>
                  <td className="px-4 py-3 font-bold text-brand-700">₹{o.total}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status}/></td>
                  <td className="px-4 py-3">
                    <select
                      value={o.status}
                      onChange={e => updateOrderStatus(o.id, e.target.value)}
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 outline-none focus:border-brand-400 bg-white"
                    >
                      {['Order Placed','Packed','Dispatched','Out for Delivery','Delivered','Cancelled'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 text-center">
          Showing {Math.min(50, filtered.length)} of {filtered.length} orders
        </div>
      </div>
    </div>
  );
}
