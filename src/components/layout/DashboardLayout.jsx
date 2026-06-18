import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Users, Truck,
  BarChart3, LogOut, Menu, X, Bell, Search, Box,
  ClipboardCheck, Building2, Zap, ShoppingBag, Settings,
  ChevronDown, MapPin, Leaf, AlertTriangle
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const MENUS = {
  admin: [
    { name: 'Dashboard',   path: '/admin/dashboard',   icon: LayoutDashboard },
    { name: 'Orders',      path: '/admin/orders',       icon: ShoppingCart },
    { name: 'Analytics',   path: '/admin/analytics',    icon: BarChart3 },
    { name: 'Simulation',  path: '/admin/simulation',   icon: Zap },
    { name: 'Farmers',     path: '/admin/farmers',      icon: Users },
  ],
  farmer: [
    { name: 'Dashboard',      path: '/farmer/dashboard',    icon: LayoutDashboard },
    { name: 'My Stock',       path: '/farmer/stock',        icon: Package },
  ],
  cluster: [
    { name: 'Dashboard',      path: '/cluster/dashboard',   icon: LayoutDashboard },
    { name: 'Inspection',     path: '/cluster/inspection',  icon: ClipboardCheck },
  ],
  warehouse: [
    { name: 'Dashboard',      path: '/warehouse/dashboard', icon: LayoutDashboard },
    { name: 'Procurement',    path: '/warehouse/procurement',icon: Zap },
    { name: 'Inventory',      path: '/warehouse/inventory', icon: Box },
    { name: 'Orders',         path: '/warehouse/orders',    icon: ShoppingCart },
  ],
  delivery: [
    { name: 'Dashboard',      path: '/delivery/dashboard',  icon: Truck },
  ],
};

const ROLE_LABELS = { admin: 'Admin Portal', farmer: 'Farmer Portal', cluster: 'Cluster Zone', warehouse: 'Warehouse', delivery: 'Delivery' };
const ROLE_COLORS = { admin: 'text-indigo-600', farmer: 'text-green-600', cluster: 'text-blue-600', warehouse: 'text-amber-600', delivery: 'text-purple-600' };

export default function DashboardLayout({ role }) {
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, notifications, simulations } = useStore();
  const menus = MENUS[role] || [];
  const hasActiveSimulation = Object.values(simulations).some(Boolean);

  if (!currentUser || currentUser.role !== role) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-100 flex flex-col fixed inset-y-0 left-0 z-40 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-slate-100 gap-3">
          <div className="w-8 h-8 gradient-green rounded-xl flex items-center justify-center shrink-0">
            <Leaf size={16} className="text-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-bold text-slate-900 text-sm leading-none">Green Cart</p>
              <p className={`text-xs font-medium mt-0.5 ${ROLE_COLORS[role]}`}>{ROLE_LABELS[role]}</p>
            </div>
          )}
          <button onClick={() => setCollapsed(!collapsed)} className="ml-auto p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
            {collapsed ? <Menu size={18} /> : <X size={18} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-0.5">
          {menus.map(item => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${active ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                title={collapsed ? item.name : undefined}
              >
                <item.icon size={18} className={active ? 'text-brand-600' : 'text-slate-400'} />
                {!collapsed && <span className="text-sm">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-slate-100">
          {!collapsed && currentUser && (
            <div className="flex items-center gap-2 px-2 py-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold shrink-0">
                {currentUser.name?.[0]}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-800 truncate">{currentUser.name}</p>
                <p className="text-xs text-slate-400 capitalize">{currentUser.role}</p>
              </div>
            </div>
          )}
          <button onClick={handleLogout}
            className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-300 w-full ${collapsed ? 'justify-center' : ''}`}
          >
            <LogOut size={18} className="transition-transform duration-300 group-hover:-translate-x-1 group-active:scale-90" />
            {!collapsed && <span className="text-sm font-bold transition-all duration-300 group-hover:pl-1">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-60'}`}>
        {/* Top Nav */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center px-6 sticky top-0 z-30">
          <div className="flex-1 max-w-sm hidden md:block">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input placeholder="Search..." className="pl-9 pr-4 py-2 bg-slate-100 rounded-xl text-sm w-full focus:bg-white focus:ring-2 focus:ring-brand-200 outline-none border border-transparent focus:border-brand-400 transition-all" />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {hasActiveSimulation && (
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold px-3 py-1.5 rounded-full animate-pulse">
                <AlertTriangle size={12} /> SIMULATION ACTIVE
              </div>
            )}
            <div className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <Bell size={20} />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 animate-slide-in">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm">Notifications</h3>
                    <button onClick={() => setNotifOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X size={14}/></button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
                    {notifications.length === 0 ? (
                      <p className="text-center text-slate-400 text-sm py-8">No notifications</p>
                    ) : notifications.slice(0, 10).map(n => (
                      <div key={n.id} className="p-3 hover:bg-slate-50">
                        <p className="text-sm text-slate-700">{n.msg}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
