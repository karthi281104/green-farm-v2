// ─────────────────────────────────────────────────────────────────
// GREEN CART – Curated Small Mock Data Engine
// ─────────────────────────────────────────────────────────────────

const fmt = (d) => d.toISOString().split('T')[0];
const addDays = (date, days) => { const d = new Date(date); d.setDate(d.getDate() + days); return d; };

// ─── PRODUCTS (5 curated) ───
export const PRODUCTS = [
  { id:'p1', name:'Tomato',   category:'Vegetables', price:42,  unit:'kg', minStock:100, image:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80', organic:true,  seasonal:true  },
  { id:'p2', name:'Onion',    category:'Vegetables', price:38,  unit:'kg', minStock:150, image:'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?w=400&q=80', organic:false, seasonal:false },
  { id:'p3', name:'Banana',   category:'Fruits',     price:52,  unit:'dozen', minStock:100, image:'https://images.unsplash.com/photo-1571501474524-124b8d145e57?w=400&q=80', organic:true,  seasonal:false },
  { id:'p4', name:'Apple',    category:'Fruits',     price:160, unit:'kg', minStock:50,  image:'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=400&q=80', organic:false, seasonal:true  },
  { id:'p5', name:'Rose',     category:'Flowers',    price:220, unit:'kg', minStock:20,  image:'https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=400&q=80', organic:true,  seasonal:false },
  { id:'p6', name:'Carrot',   category:'Vegetables', price:60,  unit:'kg', minStock:80,  image:'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80', organic:true,  seasonal:false },
  { id:'p7', name:'Potato',   category:'Vegetables', price:35,  unit:'kg', minStock:200, image:'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80', organic:false, seasonal:false },
  { id:'p8', name:'Mango',    category:'Fruits',     price:120, unit:'kg', minStock:60,  image:'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80', organic:true,  seasonal:true  },
  { id:'p9', name:'Guava',    category:'Fruits',     price:80,  unit:'kg', minStock:50,  image:'https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?w=400&q=80', organic:false, seasonal:true  },
  { id:'p10',name:'Jasmine',  category:'Flowers',    price:300, unit:'kg', minStock:10,  image:'https://images.unsplash.com/photo-1620853516593-35f115598694?w=400&q=80', organic:true,  seasonal:false },
  { id:'p11',name:'Marigold', category:'Flowers',    price:150, unit:'kg', minStock:30,  image:'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&q=80', organic:true,  seasonal:true  },
];

// ─── WAREHOUSES & CLUSTERS ───
export const WAREHOUSES = [
  { id:'w1', name:'Chennai Central Hub', city:'Chennai', capacity:5000, lat:13.0827, lng:80.2707 },
  { id:'w2', name:'Coimbatore Hub', city:'Coimbatore', capacity:4000, lat:11.0168, lng:76.9558 },
  { id:'w3', name:'Salem Hub', city:'Salem', capacity:3000, lat:11.6643, lng:78.1460 },
];

export const CLUSTERS = [
  { id:'c1', name:'Thanjavur Cluster', location:'Thanjavur', warehouseId:'w1', capacity:2500, managerId:'m1' },
  { id:'c2', name:'Salem Cluster', location:'Salem', warehouseId:'w3', capacity:2000, managerId:'m2' },
  { id:'c3', name:'Erode Cluster', location:'Erode', warehouseId:'w2', capacity:2200, managerId:'m3' },
  { id:'c4', name:'Coimbatore Cluster', location:'Coimbatore', warehouseId:'w2', capacity:3000, managerId:'m4' },
];

// ─── FARMERS (5 curated) ───
export const FARMERS = [
  { id: 'f1', name: 'Ramesh Kumar', mobile: '9988776655', location: 'Thanjavur', clusterId: 'c1', clusterName: 'Thanjavur Cluster', warehouseId: 'w1', primaryProduct: 'Tomato', totalCapacity: 200, type: 'Small', reliabilityScore: 98, onTimeDelivery: 95, qualityAcceptanceRate: 92, totalDeliveries: 120, joinedDate: '2022-01-15', bankVerified: true, rating: '4.8' },
  { id: 'f2', name: 'Suresh Pillai', mobile: '9988776644', location: 'Thanjavur', clusterId: 'c1', clusterName: 'Thanjavur Cluster', warehouseId: 'w1', primaryProduct: 'Onion', totalCapacity: 400, type: 'Large', reliabilityScore: 85, onTimeDelivery: 88, qualityAcceptanceRate: 90, totalDeliveries: 80, joinedDate: '2022-05-10', bankVerified: true, rating: '4.2' },
  { id: 'f3', name: 'Muthu Vel', mobile: '9988776633', location: 'Thanjavur', clusterId: 'c1', clusterName: 'Thanjavur Cluster', warehouseId: 'w1', primaryProduct: 'Banana', totalCapacity: 150, type: 'Small', reliabilityScore: 92, onTimeDelivery: 90, qualityAcceptanceRate: 95, totalDeliveries: 200, joinedDate: '2021-11-20', bankVerified: true, rating: '4.5' },
  { id: 'f4', name: 'Karthik N', mobile: '9988776622', location: 'Thanjavur', clusterId: 'c1', clusterName: 'Thanjavur Cluster', warehouseId: 'w1', primaryProduct: 'Mango', totalCapacity: 100, type: 'Small', reliabilityScore: 99, onTimeDelivery: 98, qualityAcceptanceRate: 99, totalDeliveries: 50, joinedDate: '2023-02-01', bankVerified: false, rating: '4.9' },
  { id: 'f5', name: 'Selvan R', mobile: '9988776611', location: 'Thanjavur', clusterId: 'c1', clusterName: 'Thanjavur Cluster', warehouseId: 'w1', primaryProduct: 'Jasmine', totalCapacity: 500, type: 'Large', reliabilityScore: 78, onTimeDelivery: 80, qualityAcceptanceRate: 85, totalDeliveries: 300, joinedDate: '2020-08-14', bankVerified: true, rating: '3.9' },
];

// ─── FARMER STOCK ───
export const generateFarmerStock = () => [
  { id: 'fs1', farmerId: 'f1', farmerName: 'Ramesh Kumar', clusterName: 'Thanjavur Cluster', product: 'Tomato', category: 'Vegetables', qty: 150, harvestDate: fmt(addDays(new Date(), 1)), status: 'Available' },
  { id: 'fs2', farmerId: 'f2', farmerName: 'Suresh Pillai', clusterName: 'Thanjavur Cluster', product: 'Onion', category: 'Vegetables', qty: 300, harvestDate: fmt(addDays(new Date(), 2)), status: 'Available' },
  { id: 'fs3', farmerId: 'f3', farmerName: 'Muthu Vel', clusterName: 'Thanjavur Cluster', product: 'Banana', category: 'Fruits', qty: 100, harvestDate: fmt(addDays(new Date(), 0)), status: 'Available' },
  { id: 'fs4', farmerId: 'f4', farmerName: 'Karthik N', clusterName: 'Thanjavur Cluster', product: 'Mango', category: 'Fruits', qty: 200, harvestDate: fmt(addDays(new Date(), 1)), status: 'Pending' },
  { id: 'fs5', farmerId: 'f5', farmerName: 'Selvan R', clusterName: 'Thanjavur Cluster', product: 'Jasmine', category: 'Flowers', qty: 50, harvestDate: fmt(addDays(new Date(), 0)), status: 'Available' },
];

// ─── INVENTORY ───
export const generateInventory = () => [
  { id: 'inv_w1_p1', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p1', product: 'Tomato', category: 'Vegetables', batchId: 'BCH-1001', qty: 250, arrivalDate: fmt(addDays(new Date(), -2)), expiryDate: fmt(addDays(new Date(), 3)), daysLeft: 3, status: 'Good' },
  { id: 'inv_w1_p2', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p2', product: 'Onion', category: 'Vegetables', batchId: 'BCH-1002', qty: 400, arrivalDate: fmt(addDays(new Date(), -5)), expiryDate: fmt(addDays(new Date(), 10)), daysLeft: 10, status: 'Good' },
  { id: 'inv_w1_p3', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p3', product: 'Banana', category: 'Fruits', batchId: 'BCH-1003', qty: 30, arrivalDate: fmt(addDays(new Date(), -4)), expiryDate: fmt(addDays(new Date(), 1)), daysLeft: 1, status: 'Expiring Soon' },
  { id: 'inv_w1_p4', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p4', product: 'Apple', category: 'Fruits', batchId: 'BCH-1004', qty: 0, arrivalDate: fmt(addDays(new Date(), -10)), expiryDate: fmt(addDays(new Date(), -1)), daysLeft: -1, status: 'Out of Stock' },
  { id: 'inv_w1_p6', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p6', product: 'Carrot', category: 'Vegetables', batchId: 'BCH-1005', qty: 150, arrivalDate: fmt(addDays(new Date(), -1)), expiryDate: fmt(addDays(new Date(), 5)), daysLeft: 5, status: 'Good' },
  { id: 'inv_w1_p7', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p7', product: 'Potato', category: 'Vegetables', batchId: 'BCH-1006', qty: 500, arrivalDate: fmt(addDays(new Date(), -2)), expiryDate: fmt(addDays(new Date(), 10)), daysLeft: 10, status: 'Good' },
  { id: 'inv_w1_p8', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p8', product: 'Mango', category: 'Fruits', batchId: 'BCH-1007', qty: 80, arrivalDate: fmt(addDays(new Date(), -2)), expiryDate: fmt(addDays(new Date(), 2)), daysLeft: 2, status: 'Expiring Soon' },
  { id: 'inv_w1_p9', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p9', product: 'Guava', category: 'Fruits', batchId: 'BCH-1008', qty: 40, arrivalDate: fmt(addDays(new Date(), -1)), expiryDate: fmt(addDays(new Date(), 4)), daysLeft: 4, status: 'Good' },
  { id: 'inv_w1_p10', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p10', product: 'Jasmine', category: 'Flowers', batchId: 'BCH-1009', qty: 5, arrivalDate: fmt(addDays(new Date(), -1)), expiryDate: fmt(addDays(new Date(), 1)), daysLeft: 1, status: 'Low Stock' },
  { id: 'inv_w1_p11', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p11', product: 'Marigold', category: 'Flowers', batchId: 'BCH-1010', qty: 15, arrivalDate: fmt(addDays(new Date(), -1)), expiryDate: fmt(addDays(new Date(), 2)), daysLeft: 2, status: 'Good' },
  { id: 'inv_w1_p5', warehouseId: 'w1', warehouseName: 'Chennai Central Hub', productId: 'p5', product: 'Rose', category: 'Flowers', batchId: 'BCH-1011', qty: 10, arrivalDate: fmt(addDays(new Date(), -1)), expiryDate: fmt(addDays(new Date(), 1)), daysLeft: 1, status: 'Low Stock' },
];

// ─── CUSTOMERS (5 curated) ───
export const CUSTOMERS = [
  { id: 'cust1', name: 'Arun V', email: 'arun@example.com', mobile: '9876543210', area: 'Anna Nagar', city: 'Chennai', totalOrders: 12, totalSpent: 4500, joinedDate: '2023-01-10', isActive: true },
  { id: 'cust2', name: 'Priya S', email: 'priya@example.com', mobile: '9876543211', area: 'T. Nagar', city: 'Chennai', totalOrders: 5, totalSpent: 1200, joinedDate: '2023-03-22', isActive: true },
  { id: 'cust3', name: 'Mohammed A', email: 'mohammed@example.com', mobile: '9876543212', area: 'Adyar', city: 'Chennai', totalOrders: 20, totalSpent: 8900, joinedDate: '2022-11-05', isActive: true },
  { id: 'cust4', name: 'Lakshmi R', email: 'lakshmi@example.com', mobile: '9876543213', area: 'Velachery', city: 'Chennai', totalOrders: 2, totalSpent: 650, joinedDate: '2023-08-15', isActive: true },
  { id: 'cust5', name: 'Vikram T', email: 'vikram@example.com', mobile: '9876543214', area: 'Mylapore', city: 'Chennai', totalOrders: 35, totalSpent: 15400, joinedDate: '2022-05-18', isActive: true },
];

// ─── ORDERS (Small set) ───
export const generateOrders = () => [
  { id: 'ORD-10001', customerId: 'cust2', customer: 'Priya S', area: 'T. Nagar', city: 'Chennai', items: [{ productId: 'p1', name: 'Tomato', price: 42, qty: 2, unit: 'kg', subtotal: 84 }], itemCount: 1, subtotal: 84, deliveryFee: 30, total: 114, status: 'Delivered', date: fmt(addDays(new Date(), -1)), estimatedDelivery: fmt(addDays(new Date(), 0)), warehouseId: 'w1' },
  { id: 'ORD-10002', customerId: 'cust3', customer: 'Mohammed A', area: 'Adyar', city: 'Chennai', items: [{ productId: 'p2', name: 'Onion', price: 38, qty: 5, unit: 'kg', subtotal: 190 }, { productId: 'p3', name: 'Banana', price: 52, qty: 1, unit: 'dozen', subtotal: 52 }], itemCount: 2, subtotal: 242, deliveryFee: 30, total: 272, status: 'Order Placed', date: fmt(new Date()), estimatedDelivery: fmt(addDays(new Date(), 1)), warehouseId: 'w1' },
];

// ─── DELIVERIES (Small set) ───
export const generateDeliveries = () => [
  { id: 'DEL-5001', type: 'Warehouse → Customer', driverName: 'Raju K', driverId: 'drv1', vehicle: 'TN-01-AB-1234', from: 'Chennai Central Hub', to: 'T. Nagar, Chennai', distance: '8 km', status: 'Completed', items: 1, earnings: 80, startTime: '09:00 AM' },
  { id: 'DEL-5002', type: 'Farm → Cluster', driverName: 'Senthil M', driverId: 'drv2', vehicle: 'TN-02-CD-5678', from: 'Thanjavur Farm', to: 'Thanjavur Cluster', distance: '12 km', status: 'In Progress', items: 50, earnings: 150, startTime: '10:30 AM' },
];

// ─── PROCUREMENT REQUESTS (Empty initially) ───
export const generateProcurementRequests = () => [];

// ─── QUALITY BATCHES (Small set) ───
export const generateQualityBatches = () => [
  { id: 'QI-6001', farmerId: 'f1', farmerName: 'Ramesh Kumar', clusterId: 'c1', clusterName: 'Thanjavur Cluster', product: 'Tomato', category: 'Vegetables', declaredWeight: 100, actualWeight: 98, damage: 2, freshness: 95, quality: 92, status: 'Pending Inspection', date: fmt(new Date()) },
];

// ─── ANALYTICS ───
export const ANALYTICS = {
  monthlySales: [
    { month: 'Jan', sales: 120000, orders: 300, wastage: 15, procurement: 80000 },
    { month: 'Feb', sales: 140000, orders: 350, wastage: 12, procurement: 95000 },
    { month: 'Mar', sales: 180000, orders: 450, wastage: 18, procurement: 120000 },
  ],
  dailySales: [
    { day: 'Day 1', sales: 4500, orders: 12 },
    { day: 'Day 2', sales: 5200, orders: 15 },
    { day: 'Day 3', sales: 4800, orders: 13 },
  ],
  productPerformance: PRODUCTS.map(p => ({ product: p.name, sold: 150, revenue: 150 * p.price, wastage: 5, category: p.category })),
  clusterPerformance: CLUSTERS.map(c => ({ cluster: c.name, received: 1500, approved: 1400, rejected: 100, efficiency: 93 })),
  warehouseEfficiency: WAREHOUSES.map(w => ({ warehouse: w.name, capacity: w.capacity, used: 1200, throughput: 800 })),
  farmerReliability: [
    { score: '90-100', count: 3 },
    { score: '80-89',  count: 1 },
    { score: '70-79',  count: 1 },
  ],
  demandForecast: PRODUCTS.map(p => ({ product: p.name, currentDemand: 100, forecastedDemand: 150, variance: 50 })),
};

export default { PRODUCTS, WAREHOUSES, CLUSTERS, FARMERS, CUSTOMERS, ANALYTICS };
