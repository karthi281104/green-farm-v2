import React from 'react';
import { useStore } from '../../context/StoreContext';
import { StatCard, ProgressBar } from '../../components/ui/UIKit';
import { PackageOpen, CheckCircle, XCircle, Users, Truck, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ClusterDashboard() {
  const { farmerStock, qualityBatches, clusters, currentUser } = useStore();
  const myCluster = clusters.find(c => c.id === (currentUser?.clusterId || 'c1')) || clusters[0];

  const incoming = farmerStock.filter(s => s.clusterName === myCluster.name && s.status === 'Available').slice(0, 5);
  const approved = qualityBatches.filter(b => b.clusterId === myCluster.id && b.status === 'Approved');
  const rejected = qualityBatches.filter(b => b.clusterId === myCluster.id && b.status === 'Rejected');
  const pending = qualityBatches.filter(b => b.clusterId === myCluster.id && b.status === 'Pending Inspection');

  const totalReceived = qualityBatches.filter(b => b.clusterId === myCluster.id).reduce((a, b) => a + b.actualWeight, 0);
  const capacityUsed = Math.min(Math.round(totalReceived / myCluster.capacity * 100), 95);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{myCluster.name} Dashboard</h1>
        <p className="text-slate-500">Cluster operations for {myCluster.location}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Incoming Today" value={`${incoming.reduce((a, s) => a + s.qty, 0)} kg`} icon={PackageOpen} color="blue"/>
        <StatCard label="Approved Batches" value={approved.length} icon={CheckCircle} color="green" trend={`${approved.length} today`}/>
        <StatCard label="Rejected Batches" value={rejected.length} icon={XCircle} color="red"/>
        <StatCard label="Assigned Farmers" value="45" icon={Users} color="purple"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Capacity */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <h2 className="font-bold text-slate-900 mb-4">Cluster Capacity</h2>
          <div className="mb-6">
            <ProgressBar value={capacityUsed} label={`Used: ${capacityUsed}%`}/>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Capacity', value: `${myCluster.capacity} kg`, color: 'text-slate-600' },
              { label: 'In Use', value: `${Math.round(myCluster.capacity * capacityUsed / 100)} kg`, color: 'text-brand-600' },
              { label: 'Available', value: `${Math.round(myCluster.capacity * (100 - capacityUsed) / 100)} kg`, color: 'text-slate-400' },
            ].map(s => (
              <div key={s.label} className="bg-slate-50 rounded-xl p-3">
                <p className={`font-bold text-lg ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Incoming Produce */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Incoming Produce</h2>
            <Link to="/cluster/inspection" className="text-brand-600 text-xs font-semibold hover:underline">Inspect →</Link>
          </div>
          <div className="space-y-3">
            {incoming.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">No incoming produce right now</p>
            ) : incoming.map(s => (
              <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900 text-sm">{s.farmerName}</p>
                  <p className="text-xs text-slate-400">{s.product} · {s.qty} kg</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"/>
                  <span className="text-xs font-medium text-brand-600">Arriving</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transport Schedule */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-5">
        <h2 className="font-bold text-slate-900 mb-4">🚛 Transport Schedule</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50">
              <tr>
                {['Time','Route','Product','Qty','Status'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-xs font-semibold text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { time: '09:00 AM', route: `${myCluster.name} → Chennai Hub`, product: 'Tomato', qty: '250 kg', status: 'Scheduled' },
                { time: '11:30 AM', route: `${myCluster.name} → Chennai Hub`, product: 'Carrot', qty: '120 kg', status: 'In Transit' },
                { time: '02:00 PM', route: `${myCluster.name} → Chennai Hub`, product: 'Rose', qty: '30 kg', status: 'Pending' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-900 font-semibold">{row.time}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{row.route}</td>
                  <td className="px-4 py-3 text-slate-900">{row.product}</td>
                  <td className="px-4 py-3 text-brand-700 font-bold">{row.qty}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${row.status === 'In Transit' ? 'bg-blue-100 text-blue-700' : row.status === 'Scheduled' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{row.status}</span>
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
