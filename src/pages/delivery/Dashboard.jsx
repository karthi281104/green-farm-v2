import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { StatusBadge, Btn } from '../../components/ui/UIKit';
import { Navigation, Package, CheckCircle2, XCircle, Truck, IndianRupee } from 'lucide-react';

const TABS = ['All', 'Farm → Cluster', 'Farm → Warehouse', 'Warehouse → Customer'];

export default function DeliveryDashboard() {
  const { deliveries, startDelivery, completeDelivery, failDelivery, currentUser } = useStore();
  const [activeTab, setActiveTab] = useState('All');

  const myDeliveries = deliveries; // In real app: filter by driverId
  const filtered = activeTab === 'All' ? myDeliveries : myDeliveries.filter(d => d.type === activeTab);
  const active = myDeliveries.filter(d => d.status === 'In Progress');
  const completed = myDeliveries.filter(d => d.status === 'Completed');
  const earnings = completed.reduce((a, d) => a + (d.earnings || 100), 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">🚚 Delivery Dashboard</h1>
          <p className="text-slate-500">{currentUser?.name || 'Raju K'} · {currentUser?.vehicle || 'TN-01-AB-1234'}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-brand-500 rounded-full animate-pulse-green"/>
          <span className="text-brand-700 font-bold text-sm">Online</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Tasks', value: active.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'Completed Today', value: completed.length, color: 'bg-brand-50 text-brand-700' },
          { label: 'Total Earnings', value: `₹${earnings}`, color: 'bg-amber-50 text-amber-700' },
          { label: 'Rating', value: '4.9 ⭐', color: 'bg-purple-50 text-purple-700' },
        ].map(s => (
          <div key={s.label} className={`rounded-2xl p-4 ${s.color} border`} style={{ borderColor: 'transparent' }}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-xs font-semibold mt-1 opacity-70">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${activeTab === t ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'}`}
          >{t}</button>
        ))}
      </div>

      {/* Delivery Cards */}
      <div className="space-y-3">
        {filtered.filter(d => d.status !== 'Completed').slice(0, 20).map(task => (
          <div key={task.id} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <StatusBadge status={task.status}/>
                  <span className="text-xs text-slate-400 font-mono">{task.id}</span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{task.type}</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-slate-300"/>
                    <div className="w-0.5 h-6 bg-slate-200"/>
                    <div className="w-2 h-2 rounded-full bg-brand-500"/>
                  </div>
                  <div className="text-sm">
                    <p className="text-slate-500">From: <span className="font-semibold text-slate-800">{task.from}</span></p>
                    <p className="text-slate-500 mt-1">To: <span className="font-semibold text-slate-800">{task.to}</span></p>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2 w-full sm:w-auto shrink-0">
                <div className="flex gap-4 sm:gap-2 text-xs text-slate-500 sm:text-right">
                  <span className="flex items-center gap-1"><Package size={12}/> {task.items} items</span>
                  <span className="flex items-center gap-1"><Navigation size={12}/> {task.distance}</span>
                  <span className="flex items-center gap-1"><IndianRupee size={12}/> ₹{task.earnings}</span>
                </div>
                <div className="flex gap-2 ml-auto sm:ml-0">
                  {task.status === 'Pending' && (
                    <Btn onClick={() => startDelivery(task.id)} size="sm" variant="secondary" icon={Truck}>Start</Btn>
                  )}
                  {task.status === 'In Progress' && (
                    <>
                      <Btn onClick={() => completeDelivery(task.id)} size="sm" variant="primary" icon={CheckCircle2}>Complete</Btn>
                      <Btn onClick={() => failDelivery(task.id)} size="sm" variant="danger" icon={XCircle}>Failed</Btn>
                    </>
                  )}
                  {task.status === 'Failed' && (
                    <Btn onClick={() => startDelivery(task.id)} size="sm" variant="outline" icon={Truck}>Retry</Btn>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Completed */}
      {completed.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h3 className="font-bold text-slate-900 mb-4">✅ Completed Today ({completed.length})</h3>
          <div className="divide-y divide-slate-50">
            {completed.slice(0, 10).map(d => (
              <div key={d.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-700 text-sm">{d.id}</p>
                  <p className="text-xs text-slate-400">{d.from} → {d.to}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-600">₹{d.earnings}</p>
                  <StatusBadge status="Completed"/>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
