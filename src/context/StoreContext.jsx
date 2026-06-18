import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  PRODUCTS, WAREHOUSES, CLUSTERS, FARMERS, CUSTOMERS, ANALYTICS,
  generateFarmerStock, generateInventory, generateOrders,
  generateDeliveries, generateProcurementRequests, generateQualityBatches
} from '../data/mockData';

const StoreContext = createContext();
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }) {
  // ── Auth ──────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // ── Core Data ─────────────────────────────────────────────
  const [products] = useState(PRODUCTS);
  const [warehouses] = useState(WAREHOUSES);
  const [clusters] = useState(CLUSTERS);
  const [farmers] = useState(FARMERS);
  const [customers] = useState(CUSTOMERS);

  // ── Live Data ─────────────────────────────────────────────
  const [farmerStock, setFarmerStock] = useState(() => generateFarmerStock());
  const [inventory, setInventory] = useState(() => generateInventory());
  const [orders, setOrders] = useState(() => generateOrders());
  const [deliveries, setDeliveries] = useState(() => generateDeliveries());
  const [procurementRequests, setProcurementRequests] = useState(() => generateProcurementRequests());
  const [qualityBatches, setQualityBatches] = useState(() => generateQualityBatches());

  // ── Cart ──────────────────────────────────────────────────
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // ── UI State ──────────────────────────────────────────────
  const [simulations, setSimulations] = useState({
    demandSpike: false, demandDrop: false, farmerShortage: false,
    farmerExcess: false, qualityRejection: false, warehouseFull: false,
    deliveryFailure: false, stockOut: false,
  });

  // ─── Notifications helper ───────────────────────────────
  const addNotification = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [{ id, msg, type, time: new Date().toLocaleTimeString() }, ...prev.slice(0, 19)]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 5000);
  }, []);

  // ─── AUTH ────────────────────────────────────────────────
  const login = useCallback((role) => {
    const users = {
      customer: { id: 'cust1', name: 'Arun V', role: 'customer', email: 'arun@example.com' },
      farmer:   { id: 'f1',    name: 'Ramesh Kumar', role: 'farmer', clusterId: 'c1', type: 'Small', reliabilityScore: 98 },
      delivery: { id: 'drv1',  name: 'Raju K', role: 'delivery', vehicle: 'TN-01-AB-1234' },
      admin:    { id: 'adm1',  name: 'Admin User', role: 'admin', email: 'admin@greencart.com' },
      cluster:  { id: 'm1',    name: 'Cluster Manager', role: 'cluster', clusterId: 'c1' },
      warehouse:{ id: 'wm1',   name: 'Warehouse Manager', role: 'warehouse', warehouseId: 'w1' },
    };
    setCurrentUser(users[role]);
    addNotification(`Welcome back, ${users[role].name}!`, 'success');
  }, [addNotification]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setCart([]);
  }, []);

  // ─── CART ────────────────────────────────────────────────
  const addToCart = useCallback((product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { ...product, quantity: qty }];
    });
    addNotification(`${product.name} added to cart`, 'success');
  }, [addNotification]);

  const updateCartQty = useCallback((id, delta) => {
    setCart(prev => {
      const updated = prev.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i);
      return updated.filter(i => i.quantity > 0);
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  }, []);

  const checkout = useCallback((discountPercent = 0) => {
    if (cart.length === 0) return null;

    // Check delivery simulation failure
    if (simulations.deliveryFailure) {
      addNotification('Delivery Partner unavailable. Please try again later.', 'error');
      return null;
    }

    // Check inventory edge case
    let inventorySufficient = true;
    let shortageItem = '';
    const tempInv = [...inventory];
    
    for (const item of cart) {
      let needed = item.quantity;
      const invItems = tempInv.filter(i => i.productId === item.id && i.qty > 0).sort((a,b) => a.daysLeft - b.daysLeft); // FIFO
      let available = invItems.reduce((sum, inv) => sum + inv.qty, 0);
      
      if (needed > available) {
        inventorySufficient = false;
        shortageItem = item.name;
        break;
      }
    }

    if (!inventorySufficient) {
      addNotification(`Failed: Insufficient inventory for ${shortageItem}. Please reduce quantity.`, 'error');
      return null;
    }

    // Deduct from inventory (Fix A: FIFO sort & Deep Copy)
    const newInventory = inventory.map(i => ({...i})).sort((a,b) => a.daysLeft - b.daysLeft);
    for (const item of cart) {
      let needed = item.quantity;
      for (let i = 0; i < newInventory.length; i++) {
        if (needed <= 0) break;
        if (newInventory[i].productId === item.id && newInventory[i].qty > 0) {
          const deduct = Math.min(newInventory[i].qty, needed);
          newInventory[i].qty -= deduct;
          needed -= deduct;
          if (newInventory[i].qty === 0) newInventory[i].status = 'Out of Stock';
        }
      }
    }
    setInventory(newInventory);

    const subtotal = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const discountAmt = Math.round(subtotal * discountPercent / 100);
    const tax = Math.round(subtotal * 0.05);
    const deliveryFee = subtotal > 299 ? 0 : 30;
    const finalTotal = subtotal + deliveryFee + tax - discountAmt;

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      customerId: currentUser?.id || 'cust1',
      customer: currentUser?.name || 'Guest',
      area: currentUser?.area || 'Anna Nagar', 
      city: currentUser?.city || 'Chennai',
      items: cart.map(i => ({ productId: i.id, name: i.name, price: i.price, qty: i.quantity, unit: i.unit, subtotal: i.price * i.quantity })),
      itemCount: cart.length,
      subtotal,
      discount: discountAmt,
      tax,
      deliveryFee,
      total: finalTotal,
      status: 'Order Placed',
      date: new Date().toISOString().split('T')[0],
      estimatedDelivery: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      warehouseId: 'w1',
    };
    setOrders(prev => [newOrder, ...prev]);

    // Auto create delivery task (Fix E: Unassigned Pool)
    setDeliveries(prev => [{
      id: `DEL-${Date.now().toString().slice(-5)}`,
      type: 'Warehouse → Customer',
      orderId: newOrder.id,
      driverName: 'Unassigned', driverId: null,
      vehicle: '—',
      from: 'Chennai Central Hub',
      to: 'Anna Nagar, Chennai',
      distance: `${Math.floor(Math.random()*8)+2} km`,
      status: 'Pending', items: cart.length, earnings: 120,
      startTime: '—',
    }, ...prev]);

    addNotification(`Order ${newOrder.id} placed successfully!`, 'success');
    setCart([]);
    return newOrder.id;
  }, [cart, currentUser, addNotification, inventory, simulations.deliveryFailure]);

  // ─── FARMER STOCK ─────────────────────────────────────────
  const addFarmerStock = useCallback((stock) => {
    const newStock = { ...stock, id: `fs_new_${Date.now()}`, status: 'Available' };
    setFarmerStock(prev => [newStock, ...prev]);
    addNotification(`Stock for ${stock.product} added successfully`, 'success');
  }, [addNotification]);

  const updateFarmerStock = useCallback((id, updates) => {
    setFarmerStock(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    addNotification('Stock updated', 'success');
  }, [addNotification]);

  const deleteFarmerStock = useCallback((id) => {
    setFarmerStock(prev => prev.filter(s => s.id !== id));
    addNotification('Stock entry removed', 'info');
  }, [addNotification]);

  // ─── PROCUREMENT ──────────────────────────────────────────
  const runProcurementAlgorithm = useCallback(() => {
    const isFestival = simulations.demandSpike;
    const isShortage = simulations.farmerShortage;

    return PRODUCTS.map(p => {
      let reasons = [];
      
      // 1. Base Forecast from historical
      const historical = ANALYTICS.productPerformance.find(a => a.product === p.name);
      let baseForecast = historical ? Math.round(historical.sold / 3) : 50;
      if (simulations.demandDrop) baseForecast = Math.round(baseForecast * 0.5);
      reasons.push('📈 Analyzed 30-day historical sales data');

      // 2. Category-specific adjustments
      let safetyPercent = 0.15;
      let spikeMultiplier = 1;

      if (p.category === 'Flowers') {
        safetyPercent = 0.30; // High spoilage risk
        spikeMultiplier = isFestival ? 3.5 : 1;
        if (isFestival) reasons.push('🎉 Festival Event: Flower demand increased 3.5x');
      } else if (p.category === 'Fruits') {
        safetyPercent = 0.20;
        spikeMultiplier = isFestival ? 2.0 : 1;
        if (isFestival) reasons.push('🎉 Festival Event: Fruit demand increased 2x');
      } else { // Vegetables
        safetyPercent = 0.15;
        spikeMultiplier = isFestival ? 1.5 : 1;
        if (isFestival) reasons.push('🎉 Festival Event: Veg demand increased 1.5x');
      }

      const finalForecast = Math.round(baseForecast * spikeMultiplier);
      const safetyStock = Math.floor(finalForecast * safetyPercent);
      reasons.push(`🛡️ Safety stock set to ${safetyPercent * 100}% due to shelf life logic`);

      // 3. Expiry & Spoilage Prediction
      let totalInv = 0;
      let expiringSoon = 0;
      inventory.forEach(i => {
        if (i.productId === p.id) {
          totalInv += i.qty;
          if (i.daysLeft <= 2) expiringSoon += i.qty;
        }
      });
      
      if (expiringSoon > 0) {
        reasons.push(`⚠️ Spoilage Risk: ${expiringSoon}kg expiring < 48 hrs`);
        // AI decides to ignore 50% of expiring stock from usable inventory to force restocking
        totalInv -= Math.floor(expiringSoon * 0.5); 
      }

      if (simulations.stockOut) {
        totalInv = 0;
        reasons.push('🚨 Critical Stock-Out Simulation: Zero inventory available');
      }

      let needed = Math.max(0, finalForecast + safetyStock - totalInv);
      if (simulations.farmerExcess) {
        needed = Math.max(0, needed - 20); // Arbitrary reduction for excess
        reasons.push('🌾 Farmer Excess: Adjusted requested quantity down');
      }

      // 4. Farmer Allocation
      const availableFarmers = farmerStock
        .filter(fs => fs.product === p.name && fs.status === 'Available')
        .filter(fs => {
          if (!isShortage) return true;
          const farmer = FARMERS.find(f => f.id === fs.farmerId);
          return farmer?.clusterId !== 'c1'; // shortage in c1
        })
        .map(fs => {
          const farmer = FARMERS.find(f => f.id === fs.farmerId);
          return {
            farmerId: fs.farmerId, farmerName: fs.farmerName,
            available: fs.qty, score: farmer?.reliabilityScore || 80,
            distance: `${Math.floor(Math.random()*30)+3} km`,
            type: farmer?.type || 'Small',
            stockId: fs.id
          };
        });

      if (isShortage) reasons.push('🌧️ Weather Issue: Bypassed Thanjavur cluster farmers');

      let remaining = needed;
      const allocations = [];
      for (const f of availableFarmers) {
        if (remaining <= 0) break;
        const allocated = Math.min(f.available, remaining);
        allocations.push({ ...f, allocated });
        remaining -= allocated;
      }

      if (remaining > 0 && needed > 0) {
         reasons.push(`❌ Supply Shortage: Unable to source ${remaining}kg`);
      } else if (allocations.length > 0) {
         reasons.push(`✅ Optimal routing: Sourced from ${allocations.length} nearby farmers`);
      }

      return { 
        productId: p.id, 
        product: p.name, 
        category: p.category,
        forecast: finalForecast, 
        currentStock: totalInv, 
        needed, 
        safety: safetyStock, 
        allocations,
        reasons
      };
    }).filter(r => r.needed > 0);
  }, [simulations, inventory, farmerStock]);

  const sendProcurementRequests = useCallback((allocations) => {
    const newReqs = allocations.flatMap(a =>
      a.allocations.map(alloc => ({
        id: `PR-${Date.now().toString().slice(-5)}-${alloc.farmerId}`,
        productId: a.productId,
        product: a.product,
        farmerId: alloc.farmerId,
        farmerName: alloc.farmerName,
        stockId: alloc.stockId,
        qty: alloc.allocated,
        status: 'Sent',
        type: alloc.type,
        sentAt: new Date().toLocaleTimeString(),
      }))
    );
    setProcurementRequests(prev => [...newReqs, ...prev]);
    
    // Fix B: Prevent double-booking by locking farmer stock immediately
    setFarmerStock(prev => prev.map(fs => {
      const alloc = allocations.flatMap(a => a.allocations).find(a => a.stockId === fs.id);
      if (alloc) {
         return { ...fs, qty: fs.qty - alloc.allocated, status: fs.qty - alloc.allocated <= 0 ? 'Requested' : 'Available' };
      }
      return fs;
    }));

    addNotification(`${newReqs.length} procurement requests sent to farmers`, 'success');
  }, [addNotification]);

  const acceptProcurementRequest = useCallback((id) => {
    setProcurementRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Accepted' } : r));
    const req = procurementRequests.find(r => r.id === id);
    if (req) {
      // Fix D: Status from Requested to Reserved
      setFarmerStock(prev => prev.map(s => s.id === req.stockId && s.status === 'Requested' ? { ...s, status: 'Reserved' } : s));
      
      const newBatch = {
        id: `QI-${Date.now().toString().slice(-4)}`,
        farmerId: req.farmerId,
        farmerName: req.farmerName,
        farmerStockId: req.stockId,
        clusterId: 'c1',
        clusterName: 'Thanjavur Cluster',
        product: req.product,
        declaredWeight: req.qty,
        actualWeight: req.qty,
        damage: 0,
        freshness: 100,
        quality: 100,
        status: 'Pending Inspection',
        date: new Date().toISOString().split('T')[0],
      };
      setQualityBatches(prev => [newBatch, ...prev]);
      addNotification('Request accepted. Quality Inspection batch generated.', 'success');
    }
  }, [addNotification, procurementRequests]);

  const rejectProcurementRequest = useCallback((id) => {
    setProcurementRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    const req = procurementRequests.find(r => r.id === id);
    if (req) {
      // Return stock back to Available
      setFarmerStock(prev => prev.map(s => s.id === req.stockId ? { ...s, qty: s.qty + req.qty, status: 'Available' } : s));
    }
    addNotification('Procurement request rejected', 'info');
  }, [addNotification, procurementRequests]);

  // ─── QUALITY INSPECTION ──────────────────────────────────
  const approveQualityBatch = useCallback((id, partial = false, updatedStats = null) => {
    // Check warehouse capacity
    const currentWeight = inventory.reduce((sum, item) => sum + item.qty, 0);
    const warehouseCap = warehouses.find(w => w.id === 'w1')?.capacity || 5000;
    
    setQualityBatches(prev => prev.map(b => {
      if (b.id !== id) return b;
      
      const actualW = updatedStats ? updatedStats.actualWeight : b.actualWeight;
      const finalQuality = updatedStats ? updatedStats.quality : b.quality;
      
      const acceptedQty = partial ? Math.floor(actualW * 0.6) : actualW;
      
      if (simulations.warehouseFull || (currentWeight + acceptedQty > warehouseCap)) {
        addNotification(`Warehouse Full: Overflow prevented. ${acceptedQty}kg of ${b.product} routed to secondary storage.`, 'error');
        // Do not add to inventory, mark as overflow
        return { ...b, status: 'Overflow/Routed', actualWeight: actualW, quality: finalQuality };
      }
      
      const newStatus = partial ? 'Partial' : 'Approved';
      // Add to inventory
      const prod = PRODUCTS.find(p => p.name === b.product);
      
      if (prod) {
        // Fix C: Dynamic Shelf Life
        let shelfLife = 5;
        if (prod.category === 'Flowers') shelfLife = 2;
        else if (prod.category === 'Fruits') shelfLife = 7;
        
        setInventory(inv => [
          {
            id: `inv_w1_${Date.now()}`,
            warehouseId: 'w1',
            warehouseName: 'Chennai Central Hub',
            productId: prod.id,
            product: prod.name,
            category: prod.category,
            batchId: `BCH-${Date.now().toString().slice(-4)}`,
            qty: acceptedQty,
            arrivalDate: new Date().toISOString().split('T')[0],
            expiryDate: new Date(Date.now() + shelfLife * 86400000).toISOString().split('T')[0],
            daysLeft: shelfLife,
            status: 'Good'
          },
          ...inv
        ]);
      }
      
      // Fix D: Mark Farmer Stock as Sold
      setFarmerStock(fs => fs.map(s => s.id === b.farmerStockId ? { ...s, status: 'Sold' } : s));
      
      addNotification(`Batch ${id} ${partial ? 'partially accepted' : 'approved'} — ${acceptedQty}kg added to inventory`, 'success');
      return { ...b, status: newStatus, actualWeight: actualW, quality: finalQuality };
    }));
  }, [addNotification, inventory, warehouses, simulations.warehouseFull]);

  const rejectQualityBatch = useCallback((id) => {
    setQualityBatches(prev => prev.map(b => b.id === id ? { ...b, status: 'Rejected' } : b));
    const batch = qualityBatches.find(b => b.id === id);
    if (batch) {
       // Fix D: Return stock to Available
       setFarmerStock(fs => fs.map(s => s.id === batch.farmerStockId ? { ...s, qty: s.qty + batch.declaredWeight, status: 'Available' } : s));
    }
    addNotification(`Batch ${id} rejected`, 'error');
  }, [addNotification, qualityBatches]);

  // ─── DELIVERY ─────────────────────────────────────────────
  const startDelivery = useCallback((id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status: 'In Progress', startTime: new Date().toLocaleTimeString() } : d));
    const delivery = deliveries.find(d => d.id === id);
    if (delivery?.orderId) {
      setOrders(prev => prev.map(o => o.id === delivery.orderId ? { ...o, status: 'Out for Delivery' } : o));
    }
    addNotification('Delivery started', 'info');
  }, [addNotification, deliveries]);

  const completeDelivery = useCallback((id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status: 'Completed' } : d));
    // Update related order status securely
    const delivery = deliveries.find(d => d.id === id);
    if (delivery?.orderId) {
      setOrders(prev => prev.map(o => o.id === delivery.orderId ? { ...o, status: 'Delivered' } : o));
    }
    addNotification('Delivery completed!', 'success');
  }, [addNotification, deliveries]);

  const failDelivery = useCallback((id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status: 'Failed' } : d));
    addNotification('Delivery marked as failed', 'error');
  }, [addNotification]);

  // ─── ORDER MANAGEMENT ─────────────────────────────────────
  const updateOrderStatus = useCallback((id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    addNotification(`Order ${id} updated to ${status}`, 'info');
  }, [addNotification]);

  // ─── SIMULATION ───────────────────────────────────────────
  const triggerSimulation = useCallback((type) => {
    setSimulations(prev => {
      const reset = Object.keys(prev).reduce((a, k) => ({ ...a, [k]: false }), {});
      return { ...reset, [type]: true };
    });
    const messages = {
      demandSpike: 'Demand spike activated — forecast doubled! Procurement engine re-running...',
      demandDrop: 'Demand drop simulated — procurement paused for 2 products',
      farmerShortage: 'Farmer shortage in Thanjavur Cluster — alternate sourcing activated',
      farmerExcess: 'Excess supply detected — system suggesting delayed procurement',
      qualityRejection: '3 batches rejected at quality gate — emergency procurement triggered',
      warehouseFull: 'Chennai Hub at 98% capacity — overflow routed to Coimbatore Hub',
      deliveryFailure: '2 delivery agents unavailable — tasks reassigned automatically',
      stockOut: 'Stock-out alert for Tomato — emergency request sent to 5 farmers',
    };
    addNotification(messages[type] || 'Simulation triggered', 'error');
  }, [addNotification]);

  const resetSimulations = useCallback(() => {
    setSimulations(Object.keys(simulations).reduce((a, k) => ({ ...a, [k]: false }), {}));
    addNotification('All simulations reset', 'success');
  }, [simulations, addNotification]);

  // ─── DERIVED STATS ────────────────────────────────────────
  const getKPIs = useCallback(() => {
    const todayOrders = orders.filter(o => o.date === new Date().toISOString().split('T')[0]);
    return {
      totalCustomers: customers.length,
      totalFarmers: farmers.length,
      totalClusters: clusters.length,
      totalWarehouses: warehouses.length,
      ordersToday: todayOrders.length,
      revenueToday: todayOrders.reduce((a, o) => a + o.total, 0),
      activeDeliveries: deliveries.filter(d => d.status === 'In Progress').length,
      pendingOrders: orders.filter(o => o.status === 'Order Placed').length,
      wastagePercent: simulations.qualityRejection ? 8.4 : 2.4,
      inventoryHealth: inventory.length > 0 ? (inventory.filter(i => i.status === 'Good').length / inventory.length * 100) : 0,
    };
  }, [orders, deliveries, inventory, simulations, customers.length, farmers.length, clusters.length, warehouses.length]);

  const purgeSpoiledInventory = useCallback(() => {
    setInventory(prev => {
      const fresh = prev.filter(i => i.daysLeft >= 0);
      const spoiled = prev.length - fresh.length;
      if (spoiled > 0) addNotification(`Cleaned up ${spoiled} expired batches from warehouse`, 'info');
      else addNotification('No spoiled inventory found', 'success');
      return fresh;
    });
  }, [addNotification]);

  const value = {
    // Auth
    currentUser, login, logout,
    // Notifications
    notifications, addNotification,
    // Static data
    products, warehouses, clusters, farmers, customers,
    analytics: ANALYTICS,
    // Live data
    farmerStock, setFarmerStock, addFarmerStock, updateFarmerStock, deleteFarmerStock,
    inventory, setInventory,
    orders, setOrders, updateOrderStatus,
    deliveries, startDelivery, completeDelivery, failDelivery,
    procurementRequests, setProcurementRequests,
    qualityBatches, approveQualityBatch, rejectQualityBatch,
    // Cart
    cart, addToCart, updateCartQty, removeFromCart, checkout,
    wishlist, toggleWishlist,
    // Procurement & Spoilage
    runProcurementAlgorithm, sendProcurementRequests,
    acceptProcurementRequest, rejectProcurementRequest,
    purgeSpoiledInventory,
    // Simulation
    simulations, triggerSimulation, resetSimulations,
    // KPIs
    getKPIs,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
