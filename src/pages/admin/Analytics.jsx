import React from 'react';
import { useStore } from '../../context/StoreContext';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';

const COLORS = ['#16a34a','#3b82f6','#f59e0b','#8b5cf6','#ef4444','#06b6d4','#ec4899'];

export default function Analytics() {
  const { analytics } = useStore();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">📊 Analytics & Insights</h1>
        <p className="text-slate-500">Deep-dive into supply chain performance</p>
      </div>

      {/* Monthly Overview */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <h2 className="font-bold text-slate-900 mb-4">📅 Monthly Performance Overview</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analytics.monthlySales} margin={{ top:5, right:20, left:0, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
              <XAxis dataKey="month" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`}/>
              <Tooltip formatter={v => typeof v === 'number' ? `₹${v.toLocaleString()}` : v} contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
              <Legend iconType="circle" iconSize={8}/>
              <Line type="monotone" dataKey="sales" name="Sales" stroke="#16a34a" strokeWidth={2.5} dot={{ r:3 }} activeDot={{ r:5 }}/>
              <Line type="monotone" dataKey="procurement" name="Procurement Cost" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Sales */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">📆 Daily Sales (Last 30 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.dailySales} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="day" tick={{ fill:'#94a3b8', fontSize:9 }} axisLine={false} tickLine={false} interval={4}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Area type="monotone" dataKey="sales" stroke="#16a34a" strokeWidth={2} fill="url(#salesGrad)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demand Forecast */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🔮 Demand Forecast vs Actual</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.demandForecast} margin={{ top:5, right:10, left:0, bottom:0 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false}/>
                <XAxis type="number" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <YAxis type="category" dataKey="product" tick={{ fill:'#64748b', fontSize:11 }} axisLine={false} tickLine={false} width={60}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Legend iconType="circle" iconSize={8}/>
                <Bar dataKey="currentDemand" name="Current" fill="#3b82f6" radius={[0,4,4,0]}/>
                <Bar dataKey="forecastedDemand" name="Forecast" fill="#16a34a" radius={[0,4,4,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Performance */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🥕 Product Performance</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.productPerformance} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="product" tick={{ fill:'#94a3b8', fontSize:9 }} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Bar dataKey="sold" name="Units Sold" fill="#16a34a" radius={[4,4,0,0]}/>
                <Bar dataKey="wastage" name="Wastage" fill="#ef4444" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Farmer Reliability */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">⭐ Farmer Reliability Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.farmerReliability} cx="50%" cy="50%" outerRadius={100} paddingAngle={3} dataKey="count" nameKey="score">
                  {analytics.farmerReliability.map((_, i) => <Cell key={i} fill={COLORS[i]}/>)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Legend formatter={(v, e) => `Score ${e.payload.score}: ${e.payload.count} farmers`} iconType="circle" iconSize={8}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Cluster vs Warehouse */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🏘️ Cluster Performance</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50"><tr>{['Cluster','Received','Approved','Rejected','Efficiency'].map(h => <th key={h} className="px-4 py-2.5 text-xs font-semibold text-slate-500">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-50">
                {analytics.clusterPerformance.map(c => (
                  <tr key={c.cluster} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold text-slate-900 text-xs">{c.cluster.split(' ')[0]}</td>
                    <td className="px-4 py-3 text-slate-600">{c.received.toLocaleString()} kg</td>
                    <td className="px-4 py-3 text-brand-600 font-bold">{c.approved.toLocaleString()} kg</td>
                    <td className="px-4 py-3 text-red-500">{c.rejected.toLocaleString()} kg</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 rounded-full h-1.5"><div className="bg-brand-500 h-1.5 rounded-full" style={{ width:`${c.efficiency}%` }}/></div>
                        <span className="font-bold text-brand-600 text-xs">{c.efficiency}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">🏭 Warehouse Efficiency</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.warehouseEfficiency} margin={{ top:5, right:10, left:0, bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
                <XAxis dataKey="warehouse" tick={{ fill:'#94a3b8', fontSize:9 }} axisLine={false} tickLine={false} tickFormatter={v => v.split(' ')[0]}/>
                <YAxis tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius:12, border:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }}/>
                <Bar dataKey="capacity" name="Capacity" fill="#e2e8f0" radius={[4,4,0,0]}/>
                <Bar dataKey="used" name="Used" fill="#3b82f6" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
