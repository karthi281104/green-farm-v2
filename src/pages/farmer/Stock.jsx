import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Modal, StatusBadge, Btn, SearchBar } from '../../components/ui/UIKit';
import { Plus, Edit2, Trash2 } from 'lucide-react';



function StockForm({ initial = {}, onSave, onCancel, products = [] }) {
  const [form, setForm] = useState({
    product: initial.product || (products[0]?.name || 'Tomato'),
    qty: initial.qty || 50,
    harvestDate: initial.harvestDate || new Date().toISOString().split('T')[0],
    status: initial.status || 'Available',
  });
  
  // Find category based on selected product
  const selectedProductObj = products.find(p => p.name === form.product);
  const category = selectedProductObj?.category || initial.category || 'Vegetables';

  const handleSave = () => {
    onSave({ ...form, category });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Product</label>
        <select value={form.product} onChange={e => setForm({...form, product: e.target.value})}
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none"
        >
          {products.map(p => <option key={p.id} value={p.name}>{p.name} ({p.category})</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Quantity (kg)</label>
        <input type="number" value={form.qty} onChange={e => setForm({...form, qty: +e.target.value})} min={1}
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Expected Harvest Date</label>
        <input type="date" value={form.harvestDate} onChange={e => setForm({...form, harvestDate: e.target.value})}
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
        <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none"
        >
          {['Available','Pending','Reserved'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <Btn onClick={handleSave} variant="primary" className="flex-1">Save Stock</Btn>
        <Btn onClick={onCancel} variant="secondary" className="flex-1">Cancel</Btn>
      </div>
    </div>
  );
}

export default function FarmerStock() {
  const { farmerStock, addFarmerStock, updateFarmerStock, deleteFarmerStock, currentUser, products, clusters } = useStore();
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const myStock = farmerStock.filter(s => s.farmerId === (currentUser?.id || 'f1') || true); // show all for demo
  const filtered = myStock.filter(s => s.product.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = (form) => {
    const clusterName = clusters?.find(c => c.id === currentUser?.clusterId)?.name || 'Thanjavur Cluster';
    addFarmerStock({ ...form, farmerId: currentUser?.id || 'f1', farmerName: currentUser?.name || 'Ramesh Kumar', clusterName });
    setAddOpen(false);
  };

  const handleEdit = (form) => {
    updateFarmerStock(editItem.id, form);
    setEditItem(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">🌾 My Stock Availability</h1>
          <p className="text-slate-500 text-sm">Manage what you have ready to supply</p>
        </div>
        <Btn onClick={() => setAddOpen(true)} variant="primary" icon={Plus}>Add Stock</Btn>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by product..."/>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Product','Category','Quantity','Harvest Date','Cluster','Status','Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.slice(0, 30).map(s => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-bold text-slate-900">{s.product}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg font-semibold">{s.category || 'Vegetables'}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-brand-700">{s.qty} kg</td>
                  <td className="px-4 py-3 text-slate-600">{s.harvestDate}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{s.clusterName}</td>
                  <td className="px-4 py-3"><StatusBadge status={s.status}/></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => setEditItem(s)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={14}/></button>
                      <button onClick={() => deleteFarmerStock(s.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="text-center py-8 text-slate-400">No stock entries found</p>}
        </div>
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 text-center">
          Showing {Math.min(30, filtered.length)} of {filtered.length} entries
        </div>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Stock">
        <StockForm products={products} onSave={handleAdd} onCancel={() => setAddOpen(false)}/>
      </Modal>
      <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Edit Stock Entry">
        <StockForm products={products} initial={editItem} onSave={handleEdit} onCancel={() => setEditItem(null)}/>
      </Modal>
    </div>
  );
}
