import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Plus, Minus, Heart, Star, ShoppingCart, ChevronRight, Leaf, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Flowers'];

function ProductCard({ product }) {
  const { addToCart, updateCartQty, toggleWishlist, wishlist, cart, inventory } = useStore();
  const inWishlist = wishlist.includes(product.id);
  const cartItem = cart.find(i => i.id === product.id);
  
  const availableStock = inventory
    .filter(i => i.productId === product.id && i.qty > 0)
    .reduce((sum, i) => sum + i.qty, 0);
  const outOfStock = availableStock === 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all group overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"/>
        {product.organic && <span className="absolute top-2 left-2 bg-brand-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">🌿 Organic</span>}
        {product.seasonal && <span className="absolute top-2 left-2 mt-6 bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-md">🍂 Seasonal</span>}
        {outOfStock && <div className="absolute inset-0 bg-white/80 flex items-center justify-center"><span className="text-red-500 font-bold text-sm">Out of Stock</span></div>}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
        >
          <Heart size={15} className={inWishlist ? 'text-red-500 fill-red-500' : 'text-slate-400'}/>
        </button>
      </div>
      <div className="p-3">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">{product.category}</span>
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-slate-900 text-sm leading-tight">{product.name}</h3>
          <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
            <Star size={11} fill="currentColor"/><span className="text-xs text-slate-500 font-medium">4.8</span>
          </div>
        </div>
        <p className="text-xs text-slate-400 mb-3">per {product.unit}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-slate-900">₹{product.price}</span>
            <span className="text-xs text-slate-400 ml-1">/{product.unit}</span>
          </div>
          {!outOfStock && (
            cartItem ? (
              <div className="flex items-center gap-1 bg-brand-50 rounded-xl overflow-hidden border border-brand-200">
                <button onClick={() => updateCartQty(product.id, -1)} className="w-8 h-8 flex items-center justify-center text-brand-600 hover:bg-brand-100 transition-colors font-bold">−</button>
                <span className="w-5 text-center text-sm font-bold text-brand-700">{cartItem.quantity}</span>
                <button onClick={() => addToCart(product)} disabled={cartItem.quantity >= availableStock} className={`w-8 h-8 flex items-center justify-center font-bold transition-colors ${cartItem.quantity >= availableStock ? 'text-slate-300' : 'text-brand-600 hover:bg-brand-100'}`}>+</button>
              </div>
            ) : (
              <button onClick={() => addToCart(product)}
                className="w-9 h-9 bg-brand-100 text-brand-700 hover:bg-brand-600 hover:text-white rounded-xl flex items-center justify-center transition-colors"
              >
                <Plus size={18}/>
              </button>
            )
          )}
          {outOfStock && (
             <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1.5 rounded-lg">No Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CustomerHome() {
  const { products, addNotification } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  const featured = products.slice(0, 4);
  const seasonal = products.filter(p => p.seasonal);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500 min-h-[280px] flex items-center">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=60)', backgroundSize: 'cover', backgroundPosition: 'center' }}/>
        <div className="relative z-10 p-8 lg:p-12 max-w-xl">
          <span className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4 backdrop-blur-sm">
            <Leaf size={12}/> 100% Farm Fresh Guaranteed
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Fresh Organic<br/>Directly from Tamil<br/>Nadu Farms
          </h1>
          <p className="text-brand-100 mb-6">Harvested today. At your door by tomorrow morning.</p>
          <button onClick={() => navigate('/customer/cart')}
            className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition-colors shadow-lg"
          >
            <ShoppingCart size={18}/> Shop Now <ChevronRight size={16}/>
          </button>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden lg:block" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600&q=70)', backgroundSize: 'cover', backgroundPosition: 'center', maskImage: 'linear-gradient(to right, transparent 0%, black 30%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 30%)' }}/>
      </div>

      {/* Quick Value Props */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: '🚀', title: 'Express Delivery', desc: 'Within 2 hours' },
          { icon: '🌿', title: '100% Organic', desc: 'Certified produce' },
          { icon: '✅', title: 'Quality Assured', desc: 'Inspected at source' },
          { icon: '💰', title: 'Best Prices', desc: 'Direct from farmers' },
        ].map(v => (
          <div key={v.title} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card flex items-center gap-3">
            <div className="text-2xl">{v.icon}</div>
            <div>
              <p className="font-bold text-slate-900 text-sm">{v.title}</p>
              <p className="text-xs text-slate-500">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-brand-600 text-white shadow-brand' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300 hover:text-brand-600'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Products */}
      {activeCategory === 'All' && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900">⭐ Featured Products</h2>
              <p className="text-sm text-slate-500">Handpicked for freshness</p>
            </div>
            <button onClick={() => document.getElementById('all-products')?.scrollIntoView({ behavior: 'smooth' })} className="text-brand-600 text-sm font-semibold hover:text-brand-700 flex items-center gap-1">View all <ChevronRight size={16}/></button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map(p => <ProductCard key={p.id} product={p}/>)}
          </div>
        </section>
      )}

      {/* Flash Sale Banner */}
      {activeCategory === 'All' && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap size={18} fill="currentColor"/>
              <span className="font-bold text-lg">Flash Sale — 30% OFF</span>
            </div>
            <p className="text-amber-100 text-sm">On all vegetables for the next 2 hours</p>
          </div>
          <button onClick={() => { setActiveCategory('Vegetables'); document.getElementById('all-products')?.scrollIntoView({ behavior: 'smooth' }); }} className="bg-white text-amber-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-amber-50 shadow-sm transition-transform active:scale-95">Shop Now</button>
        </div>
      )}

      {/* All / Filtered Products */}
      <section id="all-products">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{activeCategory === 'All' ? '🛒 All Products' : `${activeCategory}`}</h2>
            <p className="text-sm text-slate-500">{filtered.length} items available</p>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">No products found in this category</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map(p => <ProductCard key={p.id} product={p}/>)}
          </div>
        )}
      </section>

      {/* Subscription */}
      <div className="bg-brand-800 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">📦 Daily Subscription — Save 25%</h2>
          <p className="text-brand-200">Get hand-picked fresh vegetables and fruits delivered every morning. Cancel anytime.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          {['₹299/week','₹999/month'].map(plan => (
            <button key={plan} onClick={() => addNotification('Subscription added to cart! (Demo)', 'success')} className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95">{plan}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
