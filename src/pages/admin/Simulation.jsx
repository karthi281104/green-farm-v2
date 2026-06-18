import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Btn } from '../../components/ui/UIKit';
import { TrendingUp, TrendingDown, Users, Package, XCircle, Building2, Truck, AlertOctagon, RefreshCw, Zap } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'demandSpike',
    title: '🔥 Demand Spike',
    desc: 'Simulate festival-season 2× demand surge across all products',
    icon: TrendingUp,
    color: 'border-red-200 bg-red-50',
    iconColor: 'text-red-600 bg-red-100',
    actions: [
      '📊 Forecast updated — demand doubled for all products',
      '⚡ Procurement engine re-running with new targets',
      '📱 Urgent requests sent to 15 high-reliability farmers',
      '🚛 2 additional delivery vehicles activated',
      '💰 Prices automatically adjusted by 8%',
    ],
  },
  {
    id: 'demandDrop',
    title: '📉 Demand Drop',
    desc: 'Simulate off-season 50% demand reduction',
    icon: TrendingDown,
    color: 'border-blue-200 bg-blue-50',
    iconColor: 'text-blue-600 bg-blue-100',
    actions: [
      '📦 Procurement paused for 3 non-essential products',
      '⚠️ Farmers notified of reduced requirements',
      '💡 System suggests near-expiry sales & promotions',
      '📉 Safety stock levels revised downward',
      '🔔 Warehouse team alerted to reduce incoming orders',
    ],
  },
  {
    id: 'farmerShortage',
    title: '👨‍🌾 Farmer Shortage',
    desc: '30% of Thanjavur Cluster farmers unavailable',
    icon: Users,
    color: 'border-amber-200 bg-amber-50',
    iconColor: 'text-amber-600 bg-amber-100',
    actions: [
      '🔄 Procurement engine rerouted to Salem & Erode clusters',
      '🚛 Large farmers activated for direct pickup',
      '📞 Emergency outreach to 8 backup farmers',
      '⚠️ Delivery timelines extended by 2 hours',
      '📊 Reliability scores updated for absent farmers',
    ],
  },
  {
    id: 'farmerExcess',
    title: '📦 Excess Supply',
    desc: 'Farmers reporting 200% more supply than needed',
    icon: Package,
    color: 'border-green-200 bg-green-50',
    iconColor: 'text-green-600 bg-green-100',
    actions: [
      '📢 Promotional flash sale triggered in customer app',
      '📦 Surplus allocated to secondary warehouses',
      '🔖 Pricing adjusted to clear excess stock faster',
      '📅 Some procurement requests deferred by 48 hours',
      '💰 Farmers offered storage bonus for holding stock',
    ],
  },
  {
    id: 'qualityRejection',
    title: '❌ Quality Rejection',
    desc: 'Large batch (500kg Tomato) rejected at cluster quality gate',
    icon: XCircle,
    color: 'border-red-200 bg-red-50',
    iconColor: 'text-red-600 bg-red-100',
    actions: [
      '🚨 Emergency procurement request sent to 5 farmers',
      '📊 Farmer reliability score for F-034 penalized',
      '⚠️ Customer order delays flagged for affected orders',
      '🔍 Root cause investigation triggered',
      '🌡️ Quality threshold temporarily raised to 85+',
    ],
  },
  {
    id: 'warehouseFull',
    title: '🏭 Warehouse Full',
    desc: 'Chennai Hub at 98% capacity',
    icon: Building2,
    color: 'border-purple-200 bg-purple-50',
    iconColor: 'text-purple-600 bg-purple-100',
    actions: [
      '🔀 Overflow routed to Coimbatore Hub',
      '⏸️ New procurement paused for Chennai region',
      '⚠️ Near-expiry items flagged for immediate dispatch',
      '📦 Emergency order-packing drive initiated',
      '🚛 Additional delivery vehicles deployed for clearance',
    ],
  },
  {
    id: 'deliveryFailure',
    title: '🚫 Delivery Failure',
    desc: '2 delivery agents unavailable, vehicle breakdown',
    icon: Truck,
    color: 'border-slate-200 bg-slate-50',
    iconColor: 'text-slate-600 bg-slate-100',
    actions: [
      '🔄 Tasks auto-reassigned to 3 nearby available drivers',
      '📱 Affected customers notified with revised ETA',
      '🚕 Third-party logistics backup activated',
      '📊 Driver reliability scores updated',
      '💰 Compensation credits issued to delayed customers',
    ],
  },
  {
    id: 'stockOut',
    title: '⚠️ Stock-Out Alert',
    desc: 'Tomato inventory hit zero in Chennai warehouse',
    icon: AlertOctagon,
    color: 'border-amber-200 bg-amber-50',
    iconColor: 'text-amber-600 bg-amber-100',
    actions: [
      '🚨 Emergency requests sent to 5 nearby farmers',
      '🏪 Temporary substitute products suggested to customers',
      '📊 Product marked as "Temporarily Unavailable" in app',
      '⚡ Priority procurement order created',
      '📦 Inter-warehouse transfer initiated from Coimbatore',
    ],
  },
];

export default function Simulation() {
  const { simulations, triggerSimulation, resetSimulations } = useStore();
  const [activeScenario, setActiveScenario] = useState(null);

  const handleTrigger = (scenario) => {
    setActiveScenario(scenario.id);
    triggerSimulation(scenario.id);
  };

  const handleReset = () => {
    setActiveScenario(null);
    resetSimulations();
  };

  const anyActive = Object.values(simulations).some(Boolean);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Zap size={24} className="text-amber-500"/> Edge Case Simulation Lab
          </h1>
          <p className="text-slate-500">Test system resilience and see automated response actions</p>
        </div>
        {anyActive && (
          <Btn onClick={handleReset} variant="secondary" icon={RefreshCw}>Reset All Simulations</Btn>
        )}
      </div>

      {/* Active Alert */}
      {anyActive && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex items-center gap-3 animate-slide-in">
          <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse shrink-0"/>
          <div>
            <p className="font-bold text-amber-800">Simulation Active — System is responding in real-time</p>
            <p className="text-amber-600 text-sm">The Procurement Engine and other modules are now using simulated parameters. Check those pages to see the impact.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SCENARIOS.map(scenario => {
          const Icon = scenario.icon;
          const isActive = simulations[scenario.id] || activeScenario === scenario.id;
          return (
            <div key={scenario.id} className={`bg-white rounded-2xl border-2 shadow-card transition-all ${isActive ? scenario.color : 'border-slate-100 hover:border-slate-200'}`}>
              <div className="p-5">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${isActive ? scenario.iconColor : 'bg-slate-100 text-slate-400'}`}>
                    <Icon size={24}/>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-lg">{scenario.title}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{scenario.desc}</p>
                  </div>
                </div>

                <Btn
                  onClick={() => handleTrigger(scenario)}
                  variant={isActive ? 'danger' : 'secondary'}
                  className="w-full justify-center"
                  icon={isActive ? RefreshCw : Zap}
                >
                  {isActive ? 'Re-trigger' : 'Trigger Simulation'}
                </Btn>

                {isActive && (
                  <div className="mt-4 space-y-2 animate-slide-in">
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">🤖 System Actions Taken:</p>
                    {scenario.actions.map((action, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0 mt-1.5"/>
                        {action}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Card */}
      <div className="bg-brand-50 border border-brand-100 rounded-2xl p-5 flex items-start gap-4">
        <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">💡</div>
        <div>
          <h3 className="font-bold text-brand-900 mb-1">How Simulation Works</h3>
          <p className="text-sm text-brand-700">When you trigger a simulation, it affects the global state — the Procurement Engine, Inventory alerts, and KPIs will all react accordingly. Navigate to the Procurement Engine page to see live algorithm changes. Reset anytime to return to normal operations.</p>
        </div>
      </div>
    </div>
  );
}
