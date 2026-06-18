import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { SearchBar, StatusBadge, Btn } from '../../components/ui/UIKit';
import { AlertTriangle, Filter, Plus } from 'lucide-react';

const STATUS_FILTERS = ['All','Good','Low Stock','Expiring Soon','Out of Stock'];

export default function WarehouseInventory() {
  const { inventory, purgeSpoiledInventory, addNotification } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('product');

  const filtered = inventory
    .filter(i => i.product.toLowerCase().includes(search.toLowerCase()))
    .filter(i => statusFilter === 'All' || i.status === statusFilter)
    .filter(i => categoryFilter === 'All' || i.category === categoryFilter)
    .sort((a, b) => {
      if (sortBy === 'qty') return b.qty - a.qty;
      if (sortBy === 'expiry') return a.daysLeft - b.daysLeft;
      return a.product.localeCompare(b.product);
    });

  const alerts = inventory.filter(i => i.status === 'Low Stock' || i.status === 'Expiring Soon' || i.status === 'Out of Stock');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">📦 Central Inventory</h1>
          <p className="text-slate-500">Real-time stock tracking across all warehouses</p>
        </div>
        <div className="flex gap-3">
          <Btn variant="secondary" onClick={purgeSpoiledInventory} className="!text-red-600 !bg-red-50 hover:!bg-red-100">
            🗑️ Purge Spoiled
          </Btn>
          <Btn variant="primary" icon={Plus} onClick={() => addNotification('Manual stock entry opening...', 'info')}>Add Stock</Btn>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-amber-600"/>
            <h3 className="font-bold text-amber-800">{alerts.length} Stock Alerts</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {alerts.slice(0, 8).map(a => (
              <span key={a.id} className={`text-xs font-bold px-2.5 py-1 rounded-full ${a.status === 'Out of Stock' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                {a.status === 'Out of Stock' ? '❌' : '⚠️'} {a.product} ({a.warehouseName.split(' ')[0]})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 max-w-sm">
            <SearchBar value={search} onChange={setSearch} placeholder="Search products..."/>
          </div>
          <div className="flex gap-2 flex-wrap">
            {STATUS_FILTERS.map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${statusFilter === s ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'}`}
              >{s}</button>
            ))}
          </div>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-1.5 text-sm outline-none focus:border-brand-400 bg-white"
          >
            <option value="All">All Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Flowers">Flowers</option>
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-1.5 text-sm outline-none focus:border-brand-400 bg-white"
          >
            <option value="product">Sort: Product</option>
            <option value="qty">Sort: Quantity</option>
            <option value="expiry">Sort: Expiry</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-white border-b border-slate-100">
              <tr>
                {['Product','Category','Batch ID','Warehouse','Qty (kg)','Arrived','Expires','Days Left','Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(item => (
                <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${item.status === 'Out of Stock' ? 'opacity-60' : ''}`}>
                  <td className="px-4 py-3 font-bold text-slate-900">{item.product}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-lg font-bold bg-slate-100 text-slate-600`}>
                      {item.category === 'Vegetables' ? '🥬' : item.category === 'Fruits' ? '🍎' : '🌸'} {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400 font-mono">{item.batchId}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{item.warehouseName.split(' ')[0]}</td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${item.qty === 0 ? 'text-red-500' : item.qty < 100 ? 'text-amber-600' : 'text-brand-700'}`}>
                      {item.qty}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{item.arrivalDate}</td>
                  <td className="px-4 py-3 text-slate-500">{item.expiryDate}</td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${item.daysLeft <= 2 ? 'text-red-600' : item.daysLeft <= 5 ? 'text-amber-600' : 'text-slate-700'}`}>
                      {item.daysLeft}d
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={item.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 text-center">
          {filtered.length} of {inventory.length} items · Total: {filtered.reduce((a, i) => a + i.qty, 0).toLocaleString()} kg
        </div>
      </div>
    </div>
  );
}
