import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Modal, StatusBadge, Btn } from '../../components/ui/UIKit';
import { CheckCircle, XCircle, AlertOctagon, Camera, Scale } from 'lucide-react';

function InspectionForm({ batch, onApprove, onPartial, onReject, onClose }) {
  const [actualWeight, setActualWeight] = useState(batch.actualWeight);
  const [freshness, setFreshness] = useState(batch.freshness);
  const [damage, setDamage] = useState(batch.damage);
  const quality = Math.round(freshness * 0.7 + (100 - damage) * 0.3);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 text-sm">
        {[['Farmer', batch.farmerName],['Product', batch.product],['Declared Weight', `${batch.declaredWeight} kg`],['Batch ID', batch.id]].map(([l,v]) => (
          <div key={l}>
            <p className="text-slate-400 text-xs">{l}</p>
            <p className="font-bold text-slate-900">{v}</p>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Actual Weight (kg)</label>
        <input type="number" value={actualWeight} onChange={e => setActualWeight(+e.target.value)}
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-400"
        />
      </div>

      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="font-semibold text-slate-700">Freshness Score</span>
          <span className="font-bold text-brand-600">{freshness}%</span>
        </div>
        <input type="range" min={0} max={100} value={freshness} onChange={e => setFreshness(+e.target.value)}
          className="w-full accent-brand-600"/>
      </div>

      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="font-semibold text-slate-700">Damage %</span>
          <span className="font-bold text-red-500">{damage}%</span>
        </div>
        <input type="range" min={0} max={50} value={damage} onChange={e => setDamage(+e.target.value)}
          className="w-full accent-red-500"/>
      </div>

      <div className={`rounded-xl p-4 text-center ${quality >= 80 ? 'bg-brand-50 border border-brand-200' : quality >= 60 ? 'bg-amber-50 border border-amber-200' : 'bg-red-50 border border-red-200'}`}>
        <p className="text-xs font-semibold text-slate-500 mb-1">Calculated Quality Score</p>
        <p className={`text-3xl font-bold ${quality >= 80 ? 'text-brand-600' : quality >= 60 ? 'text-amber-600' : 'text-red-600'}`}>{quality}/100</p>
        <p className="text-xs font-medium mt-1">{quality >= 80 ? '✅ Excellent — Ready to accept' : quality >= 60 ? '⚠️ Fair — Consider partial accept' : '❌ Poor — Reject recommended'}</p>
      </div>

      <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 hover:bg-slate-50 cursor-pointer transition-colors">
        <Camera size={24} className="mx-auto mb-2"/>
        <p className="text-sm">Upload inspection photos</p>
        <p className="text-xs">Click to select or drag & drop</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Btn onClick={() => onApprove(batch.id, { actualWeight, freshness, damage, quality })} variant="primary" icon={CheckCircle}>Approve</Btn>
        <Btn onClick={() => onPartial(batch.id, { actualWeight, freshness, damage, quality })} variant="secondary" icon={AlertOctagon} className="!text-amber-600 !border-amber-200 hover:!bg-amber-50">Partial</Btn>
        <Btn onClick={() => onReject(batch.id, { actualWeight, freshness, damage, quality })} variant="danger" icon={XCircle}>Reject</Btn>
      </div>
    </div>
  );
}

export default function QualityInspection() {
  const { qualityBatches, approveQualityBatch, rejectQualityBatch } = useStore();
  const [selected, setSelected] = useState(null);
  const pending = qualityBatches.filter(b => !['Approved','Rejected','Partial'].includes(b.status));
  const inspected = qualityBatches.filter(b => ['Approved','Rejected','Partial'].includes(b.status));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">🔬 Quality Inspection</h1>
        <p className="text-slate-500">Review incoming batches before they enter the warehouse</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Awaiting Inspection', value: pending.length, color: 'bg-amber-50 text-amber-700 border-amber-200' },
          { label: 'Approved Today', value: qualityBatches.filter(b => b.status === 'Approved').length, color: 'bg-brand-50 text-brand-700 border-brand-200' },
          { label: 'Rejected Today', value: qualityBatches.filter(b => b.status === 'Rejected').length, color: 'bg-red-50 text-red-700 border-red-200' },
        ].map(s => (
          <div key={s.label} className={`rounded-2xl p-4 border text-center ${s.color}`}>
            <p className="text-3xl font-bold">{s.value}</p>
            <p className="text-xs font-semibold mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Batches to inspect */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-amber-50">
          <h2 className="font-bold text-slate-900">⏳ Pending Inspection ({pending.length} batches)</h2>
        </div>
        <div className="divide-y divide-slate-50">
          {pending.slice(0, 15).map(batch => (
            <div key={batch.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center"><Scale size={18} className="text-amber-600"/></div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900 text-sm">{batch.product}</p>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{batch.category}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{batch.id} · {batch.farmerName} · {batch.declaredWeight} kg</p>
                </div>
              </div>
              <Btn onClick={() => setSelected(batch)} size="sm">Inspect</Btn>
            </div>
          ))}
          {pending.length === 0 && <p className="text-center py-8 text-slate-400 text-sm">All batches have been inspected</p>}
        </div>
      </div>

      {/* Inspected Batches */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">✅ Inspected Batches</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50"><tr>{['Batch ID','Product','Category','Farmer','Weight','Quality','Status'].map(h => <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-50">
              {inspected.slice(0, 20).map(b => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{b.id}</td>
                  <td className="px-4 py-3 font-bold text-slate-900">{b.product}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg font-semibold">{b.category}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{b.farmerName}</td>
                  <td className="px-4 py-3 text-brand-700 font-semibold">{b.actualWeight} kg</td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${b.quality >= 80 ? 'text-brand-600' : b.quality >= 60 ? 'text-amber-600' : 'text-red-600'}`}>{b.quality}/100</span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={b.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Inspect Batch ${selected?.id}`}>
        {selected && (
          <InspectionForm
            batch={selected}
            onApprove={(id, stats) => { approveQualityBatch(id, false, stats); setSelected(null); }}
            onPartial={(id, stats) => { approveQualityBatch(id, true, stats); setSelected(null); }}
            onReject={(id, stats) => { rejectQualityBatch(id, stats); setSelected(null); }}
            onClose={() => setSelected(null)}
          />
        )}
      </Modal>
    </div>
  );
}
