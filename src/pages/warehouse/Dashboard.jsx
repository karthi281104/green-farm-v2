import React from 'react';
import { useStore } from '../../context/StoreContext';
import { StatCard, ProgressBar } from '../../components/ui/UIKit';
import { Box, TrendingDown, Activity, Truck, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function WarehouseDashboard() {
  const { inventory, orders, deliveries, analytics, warehouses, currentUser } = useStore();
  const hub = warehouses.find(w => w.id === currentUser?.warehouseId) || warehouses[0];

  const hubInv = inventory.filter(i => i.warehouseId === hub.id);
  const totalStock = hubInv.reduce((a, i) => a + i.qty, 0);
  const lowStock = hubInv.filter(i => i.status === 'Low Stock').length;
  const expiring = hubInv.filter(i => i.status === 'Expiring Soon').length;
  const todayOrders = orders.filter(o => o.status === 'Order Placed').length;
  const activeDeliveries = deliveries.filter(d => d.status === 'In Progress').length;
  const capacityPct = Math.round(totalStock / hub.capacity * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">🏭 {hub.name}</h1>
          <p className="text-slate-500">Main operations hub — {hub.city}</p>
        </div>
        <div className="flex gap-2">
          {lowStock > 0 && <span className="flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs font-bold px-3 py-2 rounded-xl">⚠️ {lowStock} Low Stock</span>}
          {expiring > 0 && <span className="flex items-center gap-1.5 bg-red-100 text-red-700 text-xs font-bold px-3 py-2 rounded-xl">🔴 {expiring} Expiring</span>}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Current Inventory" value={`${totalStock.toLocaleString()} kg`} icon={Box} color="blue" trend="12%" trendUp/>
        <StatCard label="Orders To Pack" value={todayOrders} icon={Activity} color="amber" trend="Today"/>
        <StatCard label="Active Deliveries" value={activeDeliveries} icon={Truck} color="purple"/>
        <StatCard label="Wastage" value="120 kg" icon={TrendingDown} color="red" trend="-0.5%"/>
      </div>

      {/* Capacity */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-slate-900">Warehouse Capacity</h2>
          <span className={`text-sm font-bold ${capacityPct > 90 ? 'text-red-600' : capacityPct > 75 ? 'text-amber-600' : 'text-brand-600'}`}>{capacityPct}% Used</span>
        </div>
        <ProgressBar value={totalStock} max={hub.capacity}/>
        <div className="grid grid-cols-3 gap-3 mt-4 text-center text-sm">
          {[['Total Cap', `${hub.capacity.toLocaleString()} kg`, 'text-slate-600'],['In Stock', `${totalStock.toLocaleString()} kg`, 'text-brand-600'],['Available', `${(hub.capacity - totalStock).toLocaleString()} kg`, 'text-slate-400']].map(([l,v,c]) => (
            <div key={l} className="bg-slate-50 rounded-xl p-3">
              <p className={`font-bold ${c}`}>{v}</p>
              <p className="text-xs text-slate-400">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">📈 Inventory Trend (This Month)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.dailySales.slice(0, 14)} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <defs>
                  <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="day" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Area type="monotone" dataKey="orders" stroke="#16a34a" strokeWidth={2.5} fill="url(#invGrad)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🛒 Sales Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.monthlySales.slice(0, 7)} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="month" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }} formatter={v => `₹${v.toLocaleString()}`}/>
                <Bar dataKey="sales" fill="#3b82f6" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
