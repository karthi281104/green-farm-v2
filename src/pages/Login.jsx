import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, User, Tractor, Truck, ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowRight, Building2, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ROLES = [
  { id: 'customer',  label: 'Customer',          icon: User,        path: '/customer/home',          color: 'bg-blue-50 border-blue-200 text-blue-700',   activeColor: 'bg-blue-600',   desc: 'Order fresh produce' },
  { id: 'farmer',    label: 'Farmer',             icon: Tractor,     path: '/farmer/dashboard',       color: 'bg-green-50 border-green-200 text-green-700', activeColor: 'bg-green-600',  desc: 'Manage your stock' },
  { id: 'delivery',  label: 'Delivery Partner',   icon: Truck,       path: '/delivery/dashboard',     color: 'bg-purple-50 border-purple-200 text-purple-700', activeColor: 'bg-purple-600', desc: 'Track your deliveries' },
  { id: 'admin',     label: 'Admin',              icon: ShieldCheck, path: '/admin/dashboard',        color: 'bg-red-50 border-red-200 text-red-700',       activeColor: 'bg-red-600',    desc: 'Full system access' },
  { id: 'cluster',   label: 'Cluster Zone',       icon: MapPin,      path: '/cluster/dashboard',      color: 'bg-amber-50 border-amber-200 text-amber-700', activeColor: 'bg-amber-600',  desc: 'Manage cluster ops' },
  { id: 'warehouse', label: 'Warehouse',          icon: Building2,   path: '/warehouse/dashboard',    color: 'bg-indigo-50 border-indigo-200 text-indigo-700', activeColor: 'bg-indigo-600', desc: 'Warehouse management' },
];

const DEMO_CREDS = { email: 'demo@greencart.com', password: 'demo123' };

export default function Login() {
  const [role, setRole] = useState(ROLES[0]);
  const [email, setEmail] = useState(DEMO_CREDS.email);
  const [password, setPassword] = useState(DEMO_CREDS.password);
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (email !== DEMO_CREDS.email || password !== DEMO_CREDS.password) {
      alert('Invalid credentials! Please use demo@greencart.com and demo123');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    login(role.id);
    navigate(role.path);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 via-white to-slate-100 p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">

        {/* Left Panel */}
        <div className="lg:w-5/12 gradient-green p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=60")', backgroundSize: 'cover', backgroundPosition: 'center' }}/>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Leaf size={26} className="text-white"/>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Green Cart</h1>
                <p className="text-green-200 text-sm">Farm-to-Home Platform</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4 leading-snug">
              Smart Organic<br/>Supply Chain<br/>for Tamil Nadu
            </h2>
            <p className="text-green-100 leading-relaxed">
              Connecting 150+ farmers, 4 cluster zones, 3 warehouses, and 500+ customers through a unified digital ecosystem.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[['150+','Farmers'],['500+','Customers'],['4','Clusters'],['3','Warehouses']].map(([v, l]) => (
                <div key={l} className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <p className="text-2xl font-bold">{v}</p>
                  <p className="text-green-200 text-xs">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-8">
            <p className="text-green-200 text-sm italic">"Fresh from Farms. Delivered with Trust." 🌱</p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:w-7/12 p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h2>
            <p className="text-slate-500 text-sm mb-8">Select your role and sign in to continue</p>

            {/* Role Selection */}
            <div className="grid grid-cols-3 gap-2 mb-8">
              {ROLES.map(r => {
                const Icon = r.icon;
                const isSelected = role.id === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => setRole(r)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${isSelected ? `border-brand-500 bg-brand-50` : 'border-slate-100 bg-slate-50 hover:border-brand-200 hover:bg-white'}`}
                  >
                    <Icon size={20} className={isSelected ? 'text-brand-600' : 'text-slate-400'} />
                    <span className={`text-xs font-semibold text-center leading-tight ${isSelected ? 'text-brand-700' : 'text-slate-500'}`}>{r.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Info */}
            <div className="bg-brand-50 border border-brand-100 rounded-xl px-4 py-2.5 mb-6 flex items-center gap-2">
              {React.createElement(role.icon, { size: 16, className: 'text-brand-600' })}
              <span className="text-sm text-brand-700 font-medium">Signing in as <strong>{role.label}</strong> — {role.desc}</span>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email or Mobile</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/>
                  <input type="text" value={email} onChange={e => setEmail(e.target.value)} required
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                    placeholder="demo@greencart.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/>
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                    className="w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPass ? <EyeOff size={16}/> : <Eye size={16}/>}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                    className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-brand-500"
                  />
                  <span className="text-sm text-slate-600">Remember me</span>
                </label>
                <button type="button" className="text-sm text-brand-600 font-semibold hover:text-brand-700">Forgot password?</button>
              </div>

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700 active:bg-brand-800 transition-all shadow-brand disabled:opacity-70"
              >
                {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/> : null}
                {loading ? 'Signing in...' : `Sign in as ${role.label}`}
                {!loading && <ArrowRight size={16}/>}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{' '}
              <button type="button" className="text-brand-600 font-semibold hover:text-brand-700">Register now</button>
            </p>

            <p className="mt-4 text-center text-xs text-slate-400 bg-slate-50 rounded-xl py-2">
              🔑 Demo: <strong>demo@greencart.com</strong> / <strong>demo123</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
