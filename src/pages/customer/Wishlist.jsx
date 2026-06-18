import React from 'react';
import { Heart, ShoppingCart, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../components/ui/UIKit';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart, products } = useStore();
  const wishedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">❤️ Wishlist ({wishedProducts.length})</h1>
      {wishedProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save products you love for later"
          action={<Link to="/customer/home" className="bg-brand-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-brand-700 transition-colors text-sm inline-block">Explore Products</Link>}
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {wishedProducts.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 group">
              <div className="relative mb-3">
                <img src={p.image} alt={p.name} className="w-full aspect-square rounded-xl object-cover bg-slate-100"/>
                <button onClick={() => toggleWishlist(p.id)} className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Heart size={14} className="text-red-500 fill-red-500"/>
                </button>
              </div>
              <p className="font-bold text-slate-900 text-sm truncate">{p.name}</p>
              <p className="text-xs text-slate-400 mb-3">₹{p.price}/{p.unit}</p>
              <button onClick={() => addToCart(p)}
                className="w-full flex items-center justify-center gap-1 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold hover:bg-brand-700 transition-colors"
              >
                <Plus size={14}/> Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
