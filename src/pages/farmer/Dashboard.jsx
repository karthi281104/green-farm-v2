import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { StatCard } from '../../components/ui/UIKit';
import { Sprout, IndianRupee, TrendingUp, Calendar, Star, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FarmerDashboard() {
  const { farmerStock, procurementRequests, acceptProcurementRequest, rejectProcurementRequest, currentUser } = useStore();

  const myStock = farmerStock.filter(fs => fs.farmerId === currentUser?.id || fs.farmerId === 'f1');
  const myRequests = procurementRequests.filter(r => r.farmerId === (currentUser?.id || 'f1'));
  const pendingRequests = procurementRequests.filter(r => r.status === 'Sent').slice(0, 5);
  const totalStockQty = myStock.reduce((a, s) => a + s.qty, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-700 to-brand-500 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl font-bold">
            {(currentUser?.name || 'Ramesh Kumar')[0]}
          </div>
          <div>
            <h1 className="text-xl font-bold">{currentUser?.name || 'Ramesh Kumar'}</h1>
            <p className="text-brand-200 text-sm">Farmer · Thanjavur Cluster · Small Farmer</p>
            <div className="flex items-center gap-1 mt-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < 4 ? 'currentColor' : 'none'} className="text-amber-300"/>)}
              <span className="text-xs text-brand-200 ml-1">4.0 · Reliability: 98%</span>
            </div>
          </div>
          <div className="ml-auto text-right hidden md:block">
            <p className="text-brand-200 text-sm">Total Deliveries</p>
            <p className="text-3xl font-bold">185</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Available Stock" value={`${totalStockQty} kg`} icon={Sprout} color="green" trend="Today"/>
        <StatCard label="Today's Earnings" value="₹4,500" icon={IndianRupee} color="amber" trend="12%" trendUp/>
        <StatCard label="Reliability Score" value="98%" icon={TrendingUp} color="blue" trend="Excellent"/>
        <StatCard label="Pending Requests" value={pendingRequests.length} icon={Calendar} color="purple"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Procurement Requests */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900">📋 Procurement Requests</h2>
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">{pendingRequests.length} pending</span>
          </div>
          <div className="space-y-3">
            {pendingRequests.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">No pending requests right now</p>
            ) : pendingRequests.map(req => (
              <div key={req.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{req.product}</span>
                    <span className="bg-red-100 text-red-600 text-xs font-bold px-1.5 py-0.5 rounded"><AlertCircle size={9} className="inline mr-0.5"/>Urgent</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{req.qty} kg required · {req.id}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => acceptProcurementRequest(req.id)}
                    className="p-1.5 bg-brand-100 text-brand-700 rounded-lg hover:bg-brand-200 transition-colors"
                  ><CheckCircle size={16}/></button>
                  <button onClick={() => rejectProcurementRequest(req.id)}
                    className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                  ><XCircle size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Stock */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900">🌾 Current Stock</h2>
            <Link to="/farmer/stock" className="text-brand-600 text-xs font-semibold hover:underline">Manage →</Link>
          </div>
          <div className="space-y-3">
            {myStock.slice(0, 5).map(s => (
              <div key={s.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center text-lg">🌱</div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{s.product}</p>
                    <p className="text-xs text-slate-400">Harvest: {s.harvestDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{s.qty} kg</p>
                  <span className={`text-xs font-medium ${s.status === 'Available' ? 'text-brand-600' : s.status === 'Reserved' ? 'text-amber-600' : 'text-slate-400'}`}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Timeline */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <h2 className="font-bold text-slate-900 mb-5">💰 Recent Payments</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'This Week', amount: '₹12,500', status: 'Paid', color: 'text-brand-600' },
            { label: 'Last Week', amount: '₹9,800', status: 'Paid', color: 'text-brand-600' },
            { label: 'Pending', amount: '₹4,500', status: 'Processing', color: 'text-amber-600' },
          ].map(p => (
            <div key={p.label} className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-1">{p.label}</p>
              <p className="text-xl font-bold text-slate-900">{p.amount}</p>
              <p className={`text-xs font-semibold ${p.color}`}>{p.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
