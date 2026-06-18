import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Leaf, MapPin, Heart, Bell, ChevronDown, Menu, X, LogOut } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Flowers', 'Organic', 'Seasonal'];

export default function CustomerLayout() {
  const navigate = useNavigate();
  const { cart, currentUser, logout, wishlist } = useStore();
  const [search, setSearch] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const cartTotal = cart.reduce((a, i) => a + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Utility bar */}
      <div className="bg-brand-800 text-white text-xs py-1.5 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-6">
          <span className="flex items-center gap-1.5"><MapPin size={11}/> Delivering across Tamil Nadu</span>
          <span>📞 Helpline: 1800-123-4567</span>
        </div>
        <div className="flex gap-4 text-brand-200">
          <span>Free delivery above ₹299</span>
          <span>|</span>
          <span>Quality Guaranteed</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          {/* Logo */}
          <Link to="/customer/home" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 gradient-green rounded-xl flex items-center justify-center">
              <Leaf size={20} className="text-white"/>
            </div>
            <span className="font-bold text-xl text-brand-700 hidden sm:block tracking-tight">Green Cart</span>
          </Link>

          {/* Search */}
          <form className="flex-1 max-w-2xl mx-4" onSubmit={e => { e.preventDefault(); }}>
            <div className="relative group">
              <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search for fresh vegetables, fruits, flowers..."
                className="w-full pl-10 pr-28 py-2.5 bg-slate-100 rounded-full text-sm focus:bg-white focus:ring-2 focus:ring-brand-200 outline-none border border-transparent focus:border-brand-400 transition-all"
              />
              <button type="submit" className="absolute right-1 inset-y-1 bg-brand-600 text-white px-5 rounded-full text-sm font-semibold hover:bg-brand-700 transition-colors">
                Search
              </button>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <Link to="/customer/wishlist" className="relative p-2.5 text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-colors hidden sm:flex items-center">
              <Heart size={22}/>
              {wishlist.length > 0 && <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-xs flex items-center justify-center rounded-full font-bold">{wishlist.length}</span>}
            </Link>
            <Link to="/customer/cart" className="flex items-center gap-2 bg-brand-600 text-white px-3 py-2 rounded-xl hover:bg-brand-700 transition-colors relative">
              <ShoppingCart size={20}/>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs opacity-80">Cart</p>
                <p className="text-sm font-bold">₹{cartTotal}</p>
              </div>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full font-bold border-2 border-white">
                  {cart.reduce((a, i) => a + i.quantity, 0)}
                </span>
              )}
            </Link>
            {/* User Details & Logout */}
            <div className="hidden md:flex items-center gap-2 pl-4 border-l border-slate-200">
               <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-brand-700 font-bold">
                 {currentUser?.name?.[0] || 'U'}
               </div>
               <button 
                 onClick={() => { logout(); navigate('/'); }}
                 className="group flex items-center gap-2 p-2 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300"
               >
                 <LogOut size={20} className="transition-transform duration-300 group-hover:-translate-x-1 group-active:scale-90" />
               </button>
            </div>
            
            {/* Mobile User / Logout */}
            <button 
              className="md:hidden p-2.5 text-slate-500 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all duration-300 group" 
              onClick={() => { logout(); navigate('/'); }}
            >
              <LogOut size={22} className="transition-transform duration-300 group-hover:-translate-x-1" />
            </button>
          </div>
        </div>

        {/* Categories */}
        <nav className="border-t border-slate-100 overflow-x-auto hide-scrollbar bg-white">
          <div className="max-w-7xl mx-auto px-4 flex gap-1 py-2">
            {CATEGORIES.map(cat => (
              <button key={cat}
                className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700 whitespace-nowrap transition-colors"
              >
                {cat === 'Organic' ? '🌿 ' : cat === 'Seasonal' ? '🍂 ' : ''}{cat}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 gradient-green rounded-xl flex items-center justify-center"><Leaf size={16} className="text-white"/></div>
              <span className="font-bold text-lg text-brand-700">Green Cart</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Fresh from Farms. Delivered with Trust. 🌱</p>
          </div>
          {[
            { title: 'Company', links: ['About Us','Blog','Careers','Press'] },
            { title: 'Support', links: ['Help Center','Track Order','Returns','Contact'] },
            { title: 'Categories', links: ['Vegetables','Fruits','Flowers','Combos'] },
          ].map(section => (
            <div key={section.title}>
              <h4 className="font-bold text-slate-900 mb-3 text-sm">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map(l => <li key={l}><a href="#" className="text-sm text-slate-500 hover:text-brand-600 transition-colors">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
          © 2024 Green Cart. All rights reserved. • Farm-to-Home Supply Chain Platform
        </div>
      </footer>
    </div>
  );
}
