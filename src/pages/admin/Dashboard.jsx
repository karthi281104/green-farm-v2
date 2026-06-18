import React from 'react';
import { useStore } from '../../context/StoreContext';
import { StatCard, ProgressBar } from '../../components/ui/UIKit';
import { Users, Tractor, Building2, Truck, ShoppingCart, IndianRupee, AlertTriangle, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#16a34a','#3b82f6','#f59e0b','#8b5cf6','#ef4444','#06b6d4'];

export default function AdminDashboard() {
  const { getKPIs, analytics, orders, deliveries, simulations, warehouses, inventory } = useStore();
  const kpis = getKPIs();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">🏠 Admin Command Center</h1>
          <p className="text-slate-500">Global overview of Green Cart operations — Tamil Nadu</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-brand-50 border border-brand-100 px-3 py-2 rounded-xl">
          <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"/>
          Live Data · Updated just now
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Customers" value={kpis.totalCustomers.toLocaleString()} icon={Users} color="blue" trend="8%" trendUp/>
        <StatCard label="Active Farmers" value={kpis.totalFarmers} icon={Tractor} color="green" trend="4%" trendUp/>
        <StatCard label="Revenue Today" value={`₹${(kpis.revenueToday/1000).toFixed(0)}k`} icon={IndianRupee} color="amber" trend="15%" trendUp/>
        <StatCard label="Orders Today" value={kpis.ordersToday} icon={ShoppingCart} color="purple" trend="12%" trendUp/>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Deliveries" value={kpis.activeDeliveries} icon={Truck} color="indigo"/>
        <StatCard label="Pending Orders" value={kpis.pendingOrders} icon={Activity} color="amber"/>
        <StatCard label="Wastage Rate" value={`${kpis.wastagePercent}%`} icon={AlertTriangle} color={kpis.wastagePercent > 5 ? 'red' : 'green'} trend={kpis.wastagePercent > 5 ? 'High' : 'Low'}/>
        <StatCard label="Inventory Health" value={`${kpis.inventoryHealth.toFixed(0)}%`} icon={Building2} color="green"/>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">📈 Revenue Trend (Monthly)</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.monthlySales} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="month" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`}/>
                <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Legend/>
                <Line type="monotone" dataKey="sales" name="Sales" stroke="#16a34a" strokeWidth={2.5} dot={{ r:3, fill:'#16a34a' }} activeDot={{ r:5 }}/>
                <Line type="monotone" dataKey="procurement" name="Procurement" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🏭 Warehouse Utilization</h2>
          <div className="space-y-5">
            {warehouses.map(w => {
              const inv = inventory.filter(i => i.warehouseId === w.id);
              const total = inv.reduce((a, i) => a + i.qty, 0);
              return (
                <div key={w.id}>
                  <ProgressBar value={total} max={w.capacity} label={w.city}/>
                </div>
              );
            })}
          </div>
          <div className="mt-6 space-y-3">
            {[
              { label: 'Cluster Performance', value: '89%', color: 'text-brand-600' },
              { label: 'Delivery Success Rate', value: '96%', color: 'text-blue-600' },
              { label: 'Quality Acceptance', value: '91%', color: 'text-amber-600' },
            ].map(s => (
              <div key={s.label} className="flex justify-between text-sm">
                <span className="text-slate-500">{s.label}</span>
                <span className={`font-bold ${s.color}`}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🥕 Product Demand Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.productPerformance.slice(0, 6)} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="sold" nameKey="product">
                  {analytics.productPerformance.slice(0,6).map((_, i) => <Cell key={i} fill={COLORS[i]}/>)}
                </Pie>
                <Tooltip formatter={v => `${v.toLocaleString()} units`} contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Legend formatter={v => v} iconType="circle" iconSize={8}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🏘️ Cluster Performance</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.clusterPerformance} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="cluster" tick={{ fill:'#94a3b8', fontSize:10 }} axisLine={false} tickLine={false} tickFormatter={v => v.split(' ')[0]}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Bar dataKey="approved" name="Approved" fill="#16a34a" radius={[4,4,0,0]}/>
                <Bar dataKey="rejected" name="Rejected" fill="#ef4444" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">🧾 Recent Orders</h2>
          <Link to="/admin/orders" className="text-brand-600 text-sm font-semibold hover:underline">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>{['Order ID','Customer','City','Total','Status'].map(h => <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.slice(0, 8).map(o => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-slate-900">{o.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-700">{o.customer}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{o.city}</td>
                  <td className="px-4 py-3 font-bold text-brand-600">₹{o.total}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      o.status === 'Delivered' ? 'bg-brand-100 text-brand-700' :
                      o.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'}`}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
