import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Package, Truck, MapPin, Clock, Phone, Star, MessageSquare } from 'lucide-react';

const STEPS = [
  { key: 'Order Placed',      icon: CheckCircle2, label: 'Order Confirmed',       desc: 'Your order has been placed' },
  { key: 'Packed',            icon: Package,       label: 'Packed at Warehouse',   desc: 'Being packed by our team' },
  { key: 'Dispatched',        icon: Truck,         label: 'Dispatched',            desc: 'On the way from warehouse' },
  { key: 'Out for Delivery',  icon: MapPin,         label: 'Out for Delivery',      desc: 'Almost there!' },
  { key: 'Delivered',         icon: CheckCircle2,  label: 'Delivered ✓',           desc: 'Enjoy your fresh produce!' },
];

export default function OrderTracking() {
  const { orders, updateOrderStatus } = useStore();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const orderId = params.get('orderId');

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [autoAdvancing, setAutoAdvancing] = useState(false);

  const myOrders = orders.filter(o => o.status !== 'Cancelled').slice(0, 10);

  useEffect(() => {
    if (orderId) {
      const found = orders.find(o => o.id === orderId);
      if (found) setSelectedOrder(found);
    } else if (myOrders.length > 0) {
      setSelectedOrder(myOrders[0]);
    }
  }, [orderId, orders]);

  // Sync selectedOrder with live orders
  useEffect(() => {
    if (selectedOrder) {
      const updated = orders.find(o => o.id === selectedOrder.id);
      if (updated) setSelectedOrder(updated);
    }
  }, [orders]);

  const currentStepIdx = STEPS.findIndex(s => s.key === selectedOrder?.status);
  
  const handleAdvance = () => {
    if (!selectedOrder) return;
    const nextStep = STEPS[currentStepIdx + 1];
    if (nextStep) updateOrderStatus(selectedOrder.id, nextStep.key);
  };

  if (!selectedOrder) return <div className="text-center py-16 text-slate-400">No orders to track</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Order Tracking</h1>
        <p className="text-slate-500">Track your fresh produce delivery in real-time</p>
      </div>

      {/* Order Selector */}
      {myOrders.length > 1 && (
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {myOrders.map(o => (
            <button key={o.id} onClick={() => setSelectedOrder(o)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap border transition-all ${selectedOrder?.id === o.id ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-600 border-slate-200'}`}
            >
              {o.id}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Tracking Panel */}
        <div className="lg:col-span-3 space-y-4">
          {/* Status Card */}
          <div className={`rounded-2xl p-6 text-white ${selectedOrder.status === 'Delivered' ? 'gradient-green' : 'bg-slate-900'}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm opacity-70">Order ID</p>
                <p className="font-bold text-lg">{selectedOrder.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-70">Est. Delivery</p>
                <p className="font-bold">{selectedOrder.estimatedDelivery}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${selectedOrder.status === 'Delivered' ? 'bg-white' : 'bg-brand-400 animate-pulse'}`}/>
              <span className="font-bold text-lg">{selectedOrder.status}</span>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card">
            <h2 className="font-bold text-slate-900 mb-6">Delivery Timeline</h2>
            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-100"/>
              <div className="space-y-6">
                {STEPS.map((step, idx) => {
                  const isCompleted = idx <= currentStepIdx;
                  const isCurrent = idx === currentStepIdx;
                  const Icon = step.icon;
                  return (
                    <div key={step.key} className="relative flex items-start gap-4 pl-12">
                      <div className={`absolute left-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-all ${isCompleted ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-400'} ${isCurrent ? 'scale-110 shadow-brand' : ''}`}>
                        <Icon size={16}/>
                      </div>
                      <div className="flex-1 pb-2">
                        <div className="flex items-center justify-between">
                          <p className={`font-bold text-sm ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>{step.label}</p>
                          {isCurrent && <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">Current</span>}
                        </div>
                        <p className={`text-xs mt-0.5 ${isCompleted ? 'text-slate-500' : 'text-slate-300'}`}>{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {selectedOrder.status !== 'Delivered' && currentStepIdx < STEPS.length - 1 && (
              <button onClick={handleAdvance}
                className="mt-6 w-full bg-brand-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-brand-700 transition-colors"
              >
                Simulate Next Step → {STEPS[currentStepIdx + 1]?.label}
              </button>
            )}
          </div>
        </div>

        {/* Order Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Delivery Partner */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-card">
            <h3 className="font-bold text-slate-900 mb-4">Delivery Partner</h3>
            <div className="flex items-center gap-3 mb-4">
              <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&q=70" alt="Driver" className="w-12 h-12 rounded-full object-cover border-2 border-brand-200"/>
              <div>
                <p className="font-bold text-slate-900">Raju K.</p>
                <div className="flex items-center gap-1 text-amber-500 text-xs">
                  <Star size={11} fill="currentColor"/><span className="text-slate-500">4.9 · 1,234 deliveries</span>
                </div>
              </div>
              <div className="ml-auto flex gap-2">
                <button className="w-9 h-9 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center hover:bg-brand-100 transition-colors">
                  <Phone size={16}/>
                </button>
                <button className="w-9 h-9 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center hover:bg-slate-100 transition-colors">
                  <MessageSquare size={16}/>
                </button>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-500 text-center">Vehicle: TN-01-AB-1234</div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-card">
            <h3 className="font-bold text-slate-900 mb-4">Items ({selectedOrder.itemCount})</h3>
            <div className="space-y-2">
              {selectedOrder.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-slate-600">{item.name} × {item.qty}</span>
                  <span className="font-semibold text-slate-900">₹{item.subtotal}</span>
                </div>
              ))}
              <div className="border-t border-slate-100 pt-2 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-brand-600">₹{selectedOrder.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
