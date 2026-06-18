import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Cpu, Truck, Sprout, ShieldCheck, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
              <Leaf size={24} />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">Green Cart</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#how-it-works" className="hover:text-brand-600 transition-colors">How it Works</a>
            <a href="#features" className="hover:text-brand-600 transition-colors">AI Features</a>
            <a href="#ecosystem" className="hover:text-brand-600 transition-colors">Our Ecosystem</a>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-600 transition-all shadow-md active:scale-95 flex items-center gap-2"
          >
            Go to Portal <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[800px] h-[800px] bg-brand-400/20 rounded-full blur-3xl opacity-50 mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 -ml-64 -mb-64 w-[800px] h-[800px] bg-amber-400/20 rounded-full blur-3xl opacity-50 mix-blend-multiply" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-bold mb-8 animate-fade-in">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
            </span>
            Live Supply Chain Simulation
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-8 max-w-4xl mx-auto animate-slide-up">
            The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">Farm-to-Home</span> Organics.
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium animate-slide-up" style={{ animationDelay: '100ms' }}>
            An AI-powered supply chain ecosystem that eliminates waste, empowers local farmers, and delivers harvest-fresh produce straight to your door in hours.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <button 
              onClick={() => navigate('/login')}
              className="w-full sm:w-auto bg-brand-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/30 active:scale-95 flex items-center justify-center gap-2"
            >
              Access Demo Portal <ArrowRight size={20} />
            </button>
            <a 
              href="#ecosystem"
              className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              Explore Architecture
            </a>
          </div>
        </div>
      </div>

      {/* Stats/Logos Strip */}
      <div className="border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
          {[
            { label: 'Active Farmers', value: '450+' },
            { label: 'Wastage Reduced', value: '94%' },
            { label: 'Average Delivery', value: '< 2 hrs' },
            { label: 'Daily Orders', value: '12,000+' }
          ].map((stat, i) => (
            <div key={i} className="text-center px-4">
              <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works / Ecosystem */}
      <section id="ecosystem" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-600 font-bold tracking-wide uppercase text-sm mb-3">One Unified Platform</h2>
            <h3 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4">5 Portals. 1 Smart Ecosystem.</h3>
            <p className="text-slate-600 text-lg">Green Cart connects every node in the supply chain in real-time, completely eliminating communication silos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100',
                title: '1. Farmer Portal', 
                desc: 'Farmers forecast harvests, update real-time stock availability, and accept AI-generated procurement requests instantly.'
              },
              { 
                icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100',
                title: '2. Cluster Zones', 
                desc: 'Micro-warehouses located near farms conduct strict quality inspections (freshness, damage, weight) before stock proceeds.'
              },
              { 
                icon: Cpu, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100',
                title: '3. Warehouse Hub', 
                desc: 'The central brain. AI procurement engine runs demand forecasts, enforces FIFO logic, and manages spoilage dynamically.'
              },
              { 
                icon: Truck, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100',
                title: '4. Delivery Fleet', 
                desc: 'Live delivery assignments, optimized routing, and real-time status updates synced directly with the end customer.'
              },
              { 
                icon: Leaf, color: 'text-brand-600', bg: 'bg-brand-50', border: 'border-brand-100',
                title: '5. Customer App', 
                desc: 'A seamless shopping experience with real-time stock limits, dynamic checkout discounts, and order tracking.'
              },
              { 
                icon: TrendingUp, color: 'text-slate-700', bg: 'bg-slate-100', border: 'border-slate-200',
                title: '6. Admin Control', 
                desc: 'Global KPI monitoring and the ability to trigger edge-case simulations (e.g., weather shortages, demand spikes).'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className={`w-14 h-14 ${feature.bg} ${feature.color} border ${feature.border} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={26} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Highlight */}
      <section id="features" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-3xl opacity-30 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-brand-400 font-bold tracking-wide uppercase text-sm mb-3">AI Procurement Engine</h2>
              <h3 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">Supply chain driven by intelligence, not guesswork.</h3>
              <div className="space-y-6">
                {[
                  { title: 'Predictive Demand Forecasting', desc: 'Analyzes 30-day historical data, seasonal trends, and current orders to calculate exact stock needed.' },
                  { title: 'Dynamic Expiry & Spoilage Engine', desc: 'Assigns category-specific shelf lives (Flowers: 2d, Vegetables: 5d) and calculates safety stock to prevent rot.' },
                  { title: 'Automated Farmer Allocation', desc: 'Ranks available farmers by reliability scores, distances, and clusters to optimize the procurement route.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1"><CheckCircle2 className="text-brand-400" size={24}/></div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => navigate('/login')}
                className="mt-10 bg-brand-500 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-brand-400 transition-colors shadow-lg shadow-brand-500/20 active:scale-95"
              >
                Try the Simulation
              </button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-blue-600 rounded-[2.5rem] transform rotate-3 scale-105 opacity-50 blur-lg" />
              <div className="relative bg-slate-800 border border-slate-700 rounded-[2.5rem] p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                  <div className="flex items-center gap-3">
                    <Cpu className="text-brand-400" size={24}/>
                    <span className="font-bold text-lg">AI Restocking Analysis</span>
                  </div>
                  <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-slate-400">v2.4.0-stable</span>
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <div className="p-3 bg-slate-900 rounded-lg text-emerald-400 border border-slate-700">
                    {`>`} Analyzed 30-day historical sales data
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg text-amber-400 border border-slate-700">
                    {`>`} Festival Event: Flower demand increased 3.5x
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg text-red-400 border border-slate-700">
                    {`>`} Spoilage Risk: 45kg expiring &lt; 48 hrs
                  </div>
                  <div className="p-3 bg-slate-900 rounded-lg text-brand-400 border border-slate-700">
                    {`>`} Optimal routing: Sourced from 3 nearby farmers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-black text-slate-900 mb-6">Ready to see it in action?</h2>
          <p className="text-xl text-slate-600 mb-10">
            Log in to the interactive demo to play the role of a Customer, Farmer, Warehouse Manager, or Admin.
          </p>
          <button 
            onClick={() => navigate('/login')}
            className="bg-slate-900 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-brand-600 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 mx-auto"
          >
            Enter Green Cart Portal <ArrowRight size={24} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 opacity-80">
            <Leaf size={20} className="text-brand-600" />
            <span className="font-black tracking-tight text-slate-900">Green Cart</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">© 2026 Green Cart Supply Chain Solutions. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
