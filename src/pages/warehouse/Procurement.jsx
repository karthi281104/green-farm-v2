import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { Btn, StatusBadge } from '../../components/ui/UIKit';
import { Cpu, Zap, Send, RefreshCw, MapPin, Users, TrendingUp, AlertTriangle } from 'lucide-react';

export default function ProcurementEngine() {
  const { runProcurementAlgorithm, sendProcurementRequests, simulations } = useStore();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const runAlgo = async () => {
    setLoading(true);
    setSent(false);
    await new Promise(r => setTimeout(r, 800));
    const r = runProcurementAlgorithm();
    setResults(r);
    setLoading(false);
  };

  useEffect(() => { runAlgo(); }, [simulations]);

  const handleSend = () => {
    sendProcurementRequests(results);
    setSent(true);
  };

  const totalNeeded = results.reduce((a, r) => a + r.needed, 0);
  const totalAllocated = results.reduce((a, r) => a + r.allocations.reduce((b, al) => b + al.allocated, 0), 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Cpu size={24} className="text-brand-600"/> Procurement Engine
          </h1>
          <p className="text-slate-500">AI-driven demand forecasting and smart allocation</p>
        </div>
        <div className="flex gap-3">
          <Btn onClick={runAlgo} variant="secondary" icon={RefreshCw}>
            {loading ? 'Running...' : 'Re-run Algorithm'}
          </Btn>
          <Btn onClick={handleSend} variant="primary" icon={Send} disabled={results.length === 0 || sent}>
            {sent ? 'Requests Sent ✓' : 'Execute Requests'}
          </Btn>
        </div>
      </div>

      {/* Simulation Alert */}
      {(simulations.demandSpike || simulations.farmerShortage) && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-amber-600 shrink-0"/>
          <div>
            <p className="font-bold text-amber-800">
              {simulations.demandSpike ? '🔥 Demand Spike Active — Forecast doubled' : '⚠️ Farmer Shortage in Thanjavur Cluster'}
            </p>
            <p className="text-amber-600 text-sm">Procurement engine recalculating with updated parameters</p>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
          <p className="text-xs font-semibold text-red-500 mb-1">TOTAL SHORTAGE</p>
          <p className="text-3xl font-bold text-red-700">{totalNeeded.toLocaleString()} kg</p>
          <p className="text-xs text-red-400 mt-1">{results.length} products need procurement</p>
        </div>
        <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4">
          <p className="text-xs font-semibold text-brand-500 mb-1">ALLOCATED</p>
          <p className="text-3xl font-bold text-brand-700">{totalAllocated.toLocaleString()} kg</p>
          <p className="text-xs text-brand-400 mt-1">From {results.reduce((a, r) => a + r.allocations.length, 0)} farmers</p>
        </div>
        <div className={`border rounded-2xl p-4 ${totalAllocated >= totalNeeded * 0.9 ? 'bg-brand-50 border-brand-200' : 'bg-amber-50 border-amber-200'}`}>
          <p className="text-xs font-semibold text-slate-500 mb-1">COVERAGE</p>
          <p className={`text-3xl font-bold ${totalAllocated >= totalNeeded * 0.9 ? 'text-brand-700' : 'text-amber-700'}`}>
            {totalNeeded > 0 ? Math.round(totalAllocated / totalNeeded * 100) : 0}%
          </p>
          <p className="text-xs text-slate-400 mt-1">{totalAllocated >= totalNeeded ? 'Sufficient supply' : 'Partial coverage'}</p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
          <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto mb-4"/>
          <p className="font-bold text-slate-700">Running procurement algorithm...</p>
          <p className="text-sm text-slate-400 mt-1">Analyzing demand, checking inventory, allocating farmers</p>
        </div>
      )}

      {/* Results */}
      {!loading && results.map(req => (
        <div key={req.productId} className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
          <div className="p-5 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">{req.product}</h3>
              <div className="flex flex-wrap gap-3 mt-1 text-xs text-slate-500">
                <span>📊 Forecast: <strong className="text-slate-900">{req.forecast.toLocaleString()} kg</strong></span>
                <span>📦 In Stock: <strong className="text-slate-900">{req.currentStock.toLocaleString()} kg</strong></span>
                <span>🔒 Safety: <strong className="text-slate-900">{req.safety.toLocaleString()} kg</strong></span>
                <span className="text-red-600 font-bold">⚠️ Needed: {req.needed.toLocaleString()} kg</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-slate-200 rounded-full h-2">
                <div className="bg-brand-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, req.allocations.reduce((a,al) => a+al.allocated,0) / req.needed * 100)}%` }}/>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {Math.min(100, Math.round(req.allocations.reduce((a,al) => a+al.allocated,0) / req.needed * 100))}%
              </span>
            </div>
          </div>

          {/* AI Reasoning Section */}
          <div className="bg-brand-50/50 px-5 py-4 border-b border-slate-100">
            <p className="text-xs font-bold text-brand-700 mb-2 uppercase tracking-wide">🧠 AI Restocking Analysis</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {req.reasons && req.reasons.map((reason, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-slate-700 bg-white px-3 py-2 rounded-lg border border-brand-100 shadow-sm">
                  <span className="leading-tight">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          {req.allocations.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-sm">
              <AlertTriangle size={24} className="text-amber-400 mx-auto mb-2"/>
              No farmer stock available for this product
            </div>
          ) : (
            <div className="divide-y divide-slate-50 bg-white">
              <div className="px-5 py-3 bg-slate-50/80 text-xs font-bold text-slate-500 border-b border-slate-100">
                RECOMMENDED SOURCING
              </div>
              {req.allocations.map((alloc, i) => (
                <div key={i} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center">
                      <MapPin size={18} className="text-brand-600"/>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{alloc.farmerName}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{alloc.distance} · Score: <span className="text-brand-600 font-semibold">{alloc.score}%</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-bold text-slate-900 text-base">{alloc.allocated} kg</p>
                      <p className="text-xs text-slate-400 uppercase tracking-wide">Allocated</p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-xl ${alloc.type === 'Large' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                      {alloc.type === 'Large' ? '🚛 Direct Pickup' : '📦 Cluster Zone'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {!loading && results.length === 0 && (
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-12 text-center">
          <Zap size={40} className="text-brand-300 mx-auto mb-4"/>
          <h3 className="font-bold text-brand-700 text-lg mb-2">All Inventory Sufficient!</h3>
          <p className="text-brand-500 text-sm">No procurement needed at this time. Run again to recheck.</p>
        </div>
      )}
    </div>
  );
}
