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
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  }, []);

  const checkout = useCallback(() => {
    if (cart.length === 0) return null;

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

    // Deduct from inventory
    const newInventory = [...inventory];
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
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      customerId: currentUser?.id || 'cust1',
      customer: currentUser?.name || 'Guest',
      area: 'Anna Nagar', city: 'Chennai',
      items: cart.map(i => ({ productId: i.id, name: i.name, price: i.price, qty: i.quantity, unit: i.unit, subtotal: i.price * i.quantity })),
      itemCount: cart.length,
      subtotal,
      deliveryFee: 30,
      total: subtotal + 30,
      status: 'Order Placed',
      date: new Date().toISOString().split('T')[0],
      estimatedDelivery: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      warehouseId: 'w1',
    };
    setOrders(prev => [newOrder, ...prev]);

    // Auto create delivery task
    setDeliveries(prev => [{
      id: `DEL-${Date.now().toString().slice(-5)}`,
      type: 'Warehouse → Customer',
      driverName: 'Raju K', driverId: 'drv1',
      vehicle: 'TN-01-AB-1234',
      from: 'Chennai Central Hub',
      to: 'Anna Nagar, Chennai',
      distance: `${Math.floor(Math.random()*8)+2} km`,
      status: 'Pending', items: cart.length, earnings: 120,
      startTime: '—',
    }, ...prev]);

    addNotification(`Order ${newOrder.id} placed successfully!`, 'success');
    setCart([]);
    return newOrder.id;
  }, [cart, currentUser, addNotification, inventory]);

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
      let baseForecast = Math.round((50 + Math.random() * 50));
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

      const needed = Math.max(0, finalForecast + safetyStock - totalInv);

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
    addNotification(`${newReqs.length} procurement requests sent to farmers`, 'success');
  }, [addNotification]);

  const acceptProcurementRequest = useCallback((id) => {
    setProcurementRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Accepted' } : r));
    const req = procurementRequests.find(r => r.id === id);
    if (req) {
      // Logic Flow: Farmer accepting creates a Quality Batch for Cluster to inspect
      // Also marks farmer stock as Reserved
      setFarmerStock(prev => prev.map(s => s.id === req.stockId ? { ...s, qty: s.qty - req.qty, status: s.qty - req.qty <= 0 ? 'Reserved' : 'Available' } : s));
      
      const newBatch = {
        id: `QI-${Date.now().toString().slice(-4)}`,
        farmerId: req.farmerId,
        farmerName: req.farmerName,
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
    addNotification('Procurement request rejected', 'info');
  }, [addNotification]);

  // ─── QUALITY INSPECTION ──────────────────────────────────
  const approveQualityBatch = useCallback((id, partial = false) => {
    setQualityBatches(prev => prev.map(b => {
      if (b.id !== id) return b;
      const newStatus = partial ? 'Partial' : 'Approved';
      // Add to inventory
      const acceptedQty = partial ? Math.floor(b.actualWeight * 0.6) : b.actualWeight;
      const prod = PRODUCTS.find(p => p.name === b.product);
      
      if (prod) {
        setInventory(inv => [
          {
            id: `inv_w1_${Date.now()}`,
            warehouseId: 'w1',
            warehouseName: 'Chennai Central Hub',
            productId: prod.id,
            product: prod.name,
            batchId: `BCH-${Date.now().toString().slice(-4)}`,
            qty: acceptedQty,
            arrivalDate: new Date().toISOString().split('T')[0],
            expiryDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0], // 5 days shelf life
            daysLeft: 5,
            status: 'Good'
          },
          ...inv
        ]);
      }
      
      addNotification(`Batch ${id} ${partial ? 'partially accepted' : 'approved'} — ${acceptedQty}kg added to inventory`, 'success');
      return { ...b, status: newStatus };
    }));
  }, [addNotification]);

  const rejectQualityBatch = useCallback((id) => {
    setQualityBatches(prev => prev.map(b => b.id === id ? { ...b, status: 'Rejected' } : b));
    addNotification(`Batch ${id} rejected`, 'error');
  }, [addNotification]);

  // ─── DELIVERY ─────────────────────────────────────────────
  const startDelivery = useCallback((id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status: 'In Progress', startTime: new Date().toLocaleTimeString() } : d));
    addNotification('Delivery started', 'info');
  }, [addNotification]);

  const completeDelivery = useCallback((id) => {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status: 'Completed' } : d));
    // Update related order status
    setOrders(prev => {
      const pendingOrder = prev.find(o => o.status === 'Out for Delivery');
      if (pendingOrder) return prev.map(o => o.id === pendingOrder.id ? { ...o, status: 'Delivered' } : o);
      return prev;
    });
    addNotification('Delivery completed!', 'success');
  }, [addNotification]);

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
    const spike = simulations.demandSpike ? 2 : 1;
    return {
      totalCustomers: customers.length,
      totalFarmers: farmers.length,
      totalClusters: clusters.length,
      totalWarehouses: warehouses.length,
      ordersToday: todayOrders.length,
      revenueToday: (todayOrders.reduce((a, o) => a + o.total, 0)) * spike,
      activeDeliveries: deliveries.filter(d => d.status === 'In Progress').length,
      pendingOrders: orders.filter(o => o.status === 'Order Placed').length,
      wastagePercent: simulations.qualityRejection ? 8.4 : 2.4,
      inventoryHealth: inventory.length > 0 ? (inventory.filter(i => i.status === 'Good').length / inventory.length * 100) : 0,
    };
  }, [orders, deliveries, inventory, simulations, customers.length, farmers.length, clusters.length, warehouses.length]);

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
    // Procurement
    runProcurementAlgorithm, sendProcurementRequests,
    acceptProcurementRequest, rejectProcurementRequest,
    // Simulation
    simulations, triggerSimulation, resetSimulations,
    // KPIs
    getKPIs,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
