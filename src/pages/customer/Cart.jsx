import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Trash2, Plus, Minus, Tag, ShieldCheck, ArrowRight, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const COUPONS = { FRESH10: 10, ORGANIC20: 20, NEWUSER: 15 };

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQty, removeFromCart, checkout } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const subtotal = cart.reduce((a, i) => a + i.price * i.quantity, 0);
  const deliveryFee = subtotal > 299 ? 0 : 30;
  const tax = Math.round(subtotal * 0.05);
  const discountAmt = Math.round(subtotal * appliedDiscount / 100);
  const total = subtotal + deliveryFee + tax - discountAmt;

  const applyCoupon = () => {
    const discount = COUPONS[couponCode.toUpperCase()];
    if (discount) { setAppliedDiscount(discount); setCouponSuccess(`${discount}% discount applied!`); setCouponError(''); }
    else { setCouponError('Invalid coupon code'); setCouponSuccess(''); }
  };

  const handleCheckout = () => {
    const orderId = checkout(appliedDiscount);
    if (orderId) navigate('/customer/tracking?orderId=' + orderId);
  };

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <ShoppingBag size={40} className="text-slate-300"/>
      </div>
      <h2 className="text-2xl font-bold text-slate-700 mb-2">Your cart is empty</h2>
      <p className="text-slate-400 mb-6">Add some fresh organic produce to get started</p>
      <button onClick={() => navigate('/customer/home')}
        className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-700 flex items-center gap-2"
      >
        <ShoppingBag size={18}/> Start Shopping
      </button>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Shopping Cart ({cart.reduce((a, i) => a + i.quantity, 0)} items)</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Items */}
        <div className="lg:w-3/5 space-y-3">
          {cart.map(item => (
            <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card flex gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover bg-slate-100 shrink-0"/>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-400">₹{item.price}/{item.unit}</p>
                    {item.organic && (
                      <span className="inline-flex items-center gap-1 text-xs text-brand-600 font-medium mt-1">
                        <ShieldCheck size={11}/> Organic Certified
                      </span>
                    )}
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0">
                    <Trash2 size={16}/>
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center rounded-xl overflow-hidden border border-slate-200">
                    <button onClick={() => updateCartQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors font-bold">−</button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateCartQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-brand-600 hover:bg-brand-50 transition-colors font-bold">+</button>
                  </div>
                  <span className="font-bold text-slate-900">₹{item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:w-2/5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 sticky top-24">
            <h2 className="font-bold text-slate-900 text-lg mb-5">Order Summary</h2>

            {/* Coupon */}
            <div className="mb-5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                  <input value={couponCode} onChange={e => setCouponCode(e.target.value)}
                    placeholder="Coupon code (FRESH10)"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none"
                  />
                </div>
                <button onClick={applyCoupon} className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-700 whitespace-nowrap">Apply</button>
              </div>
              {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
              {couponSuccess && <p className="text-brand-600 text-xs mt-1 font-medium">✓ {couponSuccess}</p>}
              <p className="text-xs text-slate-400 mt-1">Try: FRESH10 · ORGANIC20 · NEWUSER</p>
            </div>

            <div className="space-y-3 text-sm border-b border-slate-100 pb-4 mb-4">
              {[
                ['Subtotal', `₹${subtotal}`],
                ['Delivery fee', deliveryFee === 0 ? '🎉 FREE' : `₹${deliveryFee}`],
                ['GST (5%)', `₹${tax}`],
                ...(appliedDiscount ? [[`Discount (${appliedDiscount}%)`, `-₹${discountAmt}`]] : []),
              ].map(([l, v]) => (
                <div key={l} className={`flex justify-between ${v.startsWith('-') ? 'text-brand-600 font-medium' : ''}`}>
                  <span className="text-slate-500">{l}</span>
                  <span className="font-semibold text-slate-900">{v}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-slate-900 text-lg">Total</span>
              <span className="font-bold text-2xl text-slate-900">₹{total}</span>
            </div>

            {subtotal < 299 && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700 font-medium">
                Add ₹{299 - subtotal} more for FREE delivery! 🚀
              </div>
            )}

            <button onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 active:bg-brand-800 shadow-brand transition-all"
            >
              Place Order · ₹{total} <ArrowRight size={20}/>
            </button>

            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-400">
              <span>🔒 Secure Payment</span>
              <span>🔄 Easy Returns</span>
              <span>✅ Quality Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
