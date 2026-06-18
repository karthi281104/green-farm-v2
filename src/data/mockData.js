// ─────────────────────────────────────────────────────────────────
// GREEN CART – Complete Mock Data Engine
// ─────────────────────────────────────────────────────────────────

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const fmt = (d) => d.toISOString().split('T')[0];
const addDays = (date, days) => { const d = new Date(date); d.setDate(d.getDate() + days); return d; };

// ─── PRODUCTS ───
export const PRODUCTS = [
  { id:'p1', name:'Tomato',   category:'Vegetables', price:42,  unit:'kg',     minStock:200, image:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80', organic:true,  seasonal:true  },
  { id:'p2', name:'Onion',    category:'Vegetables', price:38,  unit:'kg',     minStock:300, image:'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?w=400&q=80', organic:false, seasonal:false },
  { id:'p3', name:'Potato',   category:'Vegetables', price:32,  unit:'kg',     minStock:300, image:'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80', organic:false, seasonal:false },
  { id:'p4', name:'Carrot',   category:'Vegetables', price:55,  unit:'kg',     minStock:150, image:'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80', organic:true,  seasonal:true  },
  { id:'p5', name:'Beans',    category:'Vegetables', price:65,  unit:'kg',     minStock:100, image:'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&q=80', organic:true,  seasonal:false },
  { id:'p6', name:'Brinjal',  category:'Vegetables', price:48,  unit:'kg',     minStock:100, image:'https://images.unsplash.com/photo-1614806687007-2215be5a74dc?w=400&q=80', organic:true,  seasonal:true  },
  { id:'p7', name:'Banana',   category:'Fruits',     price:52,  unit:'dozen',  minStock:200, image:'https://images.unsplash.com/photo-1571501474524-124b8d145e57?w=400&q=80', organic:true,  seasonal:false },
  { id:'p8', name:'Apple',    category:'Fruits',     price:160, unit:'kg',     minStock:100, image:'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=400&q=80', organic:false, seasonal:true  },
  { id:'p9', name:'Mango',    category:'Fruits',     price:130, unit:'kg',     minStock:150, image:'https://images.unsplash.com/photo-1553279768-865429fd3e39?w=400&q=80', organic:true,  seasonal:true  },
  { id:'p10',name:'Guava',    category:'Fruits',     price:85,  unit:'kg',     minStock:80,  image:'https://images.unsplash.com/photo-1621831804245-201ea187b5bc?w=400&q=80', organic:true,  seasonal:false },
  { id:'p11',name:'Papaya',   category:'Fruits',     price:45,  unit:'piece',  minStock:80,  image:'https://images.unsplash.com/photo-1617112848923-cc223439401b?w=400&q=80', organic:true,  seasonal:false },
  { id:'p12',name:'Rose',     category:'Flowers',    price:220, unit:'kg',     minStock:30,  image:'https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=400&q=80', organic:true,  seasonal:false },
  { id:'p13',name:'Jasmine',  category:'Flowers',    price:420, unit:'kg',     minStock:20,  image:'https://images.unsplash.com/photo-1515942400420-2b98fed1f515?w=400&q=80', organic:true,  seasonal:false },
  { id:'p14',name:'Marigold', category:'Flowers',    price:160, unit:'kg',     minStock:40,  image:'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80', organic:true,  seasonal:true  },
];

// ─── WAREHOUSES ───
export const WAREHOUSES = [
  { id:'w1', name:'Chennai Central Hub',   city:'Chennai',     capacity:12000, lat:13.0827, lng:80.2707 },
  { id:'w2', name:'Coimbatore Hub',        city:'Coimbatore',  capacity:8000,  lat:11.0168, lng:76.9558 },
  { id:'w3', name:'Madurai Distribution',  city:'Madurai',     capacity:6000,  lat:9.9252,  lng:78.1198 },
];

// ─── CLUSTERS ───
export const CLUSTERS = [
  { id:'c1', name:'Thanjavur Cluster',  location:'Thanjavur', warehouseId:'w1', capacity:2500, managerId:'m1' },
  { id:'c2', name:'Salem Cluster',      location:'Salem',     warehouseId:'w2', capacity:2000, managerId:'m2' },
  { id:'c3', name:'Erode Cluster',      location:'Erode',     warehouseId:'w2', capacity:1800, managerId:'m3' },
  { id:'c4', name:'Trichy Cluster',     location:'Trichy',    warehouseId:'w3', capacity:1500, managerId:'m4' },
];

// ─── FARMERS (150) ───
const farmerNames = [
  'Ramesh Kumar','Suresh Pillai','Muthu Vel','Karthik N','Selvan R','Arumugam K',
  'Pandian S','Murugan A','Balaraman T','Anbazhagan M','Ramasamy P','Gnanasekaran V',
  'Krishnamurthy L','Nataraj C','Ponnusamy D','Thiruvenkatam','Venkatesan B','Govindan R',
  'Chelladurai M','Muthukrishnan A','Palanisamy S','Sivakumar P','Rajasekaran G','Duraisamy K',
  'Marimuthu T','Thangavel A','Kannappan R','Periyasamy S','Kandasamy M','Rajan V',
];
const farmerLocations = ['Thanjavur','Salem','Erode','Trichy','Nagapattinam','Karur','Pudukkottai','Tiruvarur'];
const farmerProducts = ['Tomato','Onion','Potato','Carrot','Beans','Brinjal','Banana','Mango','Rose','Jasmine','Marigold'];

export const FARMERS = Array.from({ length: 150 }, (_, i) => {
  const name = farmerNames[i % farmerNames.length] + (i >= farmerNames.length ? ` ${Math.floor(i/farmerNames.length)+1}` : '');
  const cluster = CLUSTERS[i % 4];
  const primaryProduct = farmerProducts[i % farmerProducts.length];
  const totalCapacity = rand(80, 600);
  return {
    id: `f${i+1}`,
    name,
    mobile: `9${rand(100000000,999999999)}`,
    location: farmerLocations[i % farmerLocations.length],
    clusterId: cluster.id,
    clusterName: cluster.name,
    warehouseId: cluster.warehouseId,
    primaryProduct,
    totalCapacity,
    type: totalCapacity >= 300 ? 'Large' : 'Small',
    reliabilityScore: rand(72, 99),
    onTimeDelivery: rand(75, 99),
    qualityAcceptanceRate: rand(80, 98),
    totalDeliveries: rand(20, 350),
    joinedDate: fmt(addDays(new Date('2021-01-01'), rand(0,900))),
    bankVerified: Math.random() > 0.1,
    rating: (rand(38, 50) / 10).toFixed(1),
  };
});

// ─── FARMER STOCK ───
export const generateFarmerStock = () =>
  FARMERS.flatMap((f, i) => {
    const count = rand(1, 3);
    return Array.from({ length: count }, (_, j) => ({
      id: `fs${f.id}_${j}`,
      farmerId: f.id,
      farmerName: f.name,
      clusterName: f.clusterName,
      product: farmerProducts[(i + j) % farmerProducts.length],
      qty: rand(50, f.totalCapacity),
      harvestDate: fmt(addDays(new Date(), rand(-2, 5))),
      status: pick(['Available','Reserved','Delivered','Pending']),
    }));
  });

// ─── INVENTORY ───
const inventoryStatuses = ['Good','Expiring Soon','Low Stock','Expired'];
export const generateInventory = () =>
  WAREHOUSES.flatMap(w =>
    PRODUCTS.map((p, i) => {
      const qty = rand(0, 800);
      const arrivalDate = addDays(new Date(), -rand(0, 10));
      const shelfLife = rand(2, 14);
      const expiryDate = addDays(arrivalDate, shelfLife);
      const daysLeft = Math.floor((expiryDate - new Date()) / 86400000);
      const status = qty === 0 ? 'Out of Stock' : daysLeft <= 2 ? 'Expiring Soon' : qty < p.minStock ? 'Low Stock' : 'Good';
      return {
        id: `inv_${w.id}_${p.id}`,
        warehouseId: w.id,
        warehouseName: w.name,
        productId: p.id,
        product: p.name,
        batchId: `BCH-${2000 + i + PRODUCTS.length * WAREHOUSES.indexOf(w)}`,
        qty,
        arrivalDate: fmt(arrivalDate),
        expiryDate: fmt(expiryDate),
        daysLeft,
        status,
      };
    })
  );

// ─── CUSTOMERS (500) ───
const customerNames = ['Arun V','Priya S','Mohammed A','Lakshmi R','Vikram T','Kavitha M','Ravi K','Deepa P','Suresh N','Nithya A','Balaji G','Saranya T'];
const chennaiAreas = ['Anna Nagar','T. Nagar','Adyar','Velachery','Mylapore','Nungambakkam','Porur','Tambaram','Perambur','Egmore'];

export const CUSTOMERS = Array.from({ length: 500 }, (_, i) => ({
  id: `cust${i+1}`,
  name: customerNames[i % customerNames.length] + (i >= customerNames.length ? ` ${i+1}` : ''),
  email: `user${i+1}@example.com`,
  mobile: `9${rand(100000000,999999999)}`,
  area: chennaiAreas[i % chennaiAreas.length],
  city: pick(['Chennai','Coimbatore','Madurai']),
  totalOrders: rand(1, 45),
  totalSpent: rand(200, 25000),
  joinedDate: fmt(addDays(new Date('2022-01-01'), rand(0, 700))),
  isActive: Math.random() > 0.1,
}));

// ─── ORDERS (500+) ───
const orderStatuses = ['Order Placed','Packed','Dispatched','Out for Delivery','Delivered','Cancelled'];
const generateOrderItems = () => {
  const count = rand(1, 5);
  return Array.from({ length: count }, () => {
    const p = PRODUCTS[rand(0, PRODUCTS.length - 1)];
    const qty = rand(1, 5);
    return { productId: p.id, name: p.name, price: p.price, qty, unit: p.unit, subtotal: p.price * qty };
  });
};

export const generateOrders = () =>
  Array.from({ length: 520 }, (_, i) => {
    const customer = CUSTOMERS[i % CUSTOMERS.length];
    const items = generateOrderItems();
    const subtotal = items.reduce((a, it) => a + it.subtotal, 0);
    const delivery = 30;
    const total = subtotal + delivery;
    const status = orderStatuses[rand(0, orderStatuses.length - 1)];
    const orderDate = addDays(new Date(), -rand(0, 60));
    return {
      id: `ORD-${10000 + i}`,
      customerId: customer.id,
      customer: customer.name,
      area: customer.area,
      city: customer.city,
      items,
      itemCount: items.length,
      subtotal,
      deliveryFee: delivery,
      total,
      status,
      date: fmt(orderDate),
      estimatedDelivery: fmt(addDays(orderDate, 1)),
      warehouseId: pick(WAREHOUSES).id,
    };
  });

// ─── DELIVERIES ───
const deliveryTypes = ['Farm → Cluster','Farm → Warehouse','Warehouse → Customer'];
export const generateDeliveries = () =>
  Array.from({ length: 120 }, (_, i) => {
    const type = deliveryTypes[i % 3];
    const status = pick(['Pending','In Progress','Completed','Failed']);
    return {
      id: `DEL-${5000 + i}`,
      type,
      driverName: pick(['Raju K','Senthil M','Praveen R','Arjun D','Murugan T']),
      driverId: `drv${(i % 5) + 1}`,
      vehicle: `TN-${rand(10,99)}-AB-${rand(1000,9999)}`,
      from: type === 'Farm → Cluster' ? pick(farmerLocations) : type === 'Farm → Warehouse' ? pick(farmerLocations) : pick(WAREHOUSES).name,
      to: type === 'Farm → Cluster' ? pick(CLUSTERS).name : type === 'Farm → Warehouse' ? pick(WAREHOUSES).name : `${pick(chennaiAreas)}, ${pick(['Chennai','Coimbatore'])}`,
      distance: `${rand(3, 45)} km`,
      status,
      items: rand(1, 8),
      earnings: rand(80, 400),
      startTime: `${rand(6,18)}:${rand(0,5)}${rand(0,9)} AM`,
    };
  });

// ─── PROCUREMENT REQUESTS ───
export const generateProcurementRequests = () =>
  PRODUCTS.slice(0, 8).map((p, i) => {
    const forecast = rand(500, 2000);
    const currentStock = rand(0, forecast);
    const safety = Math.floor(forecast * 0.15);
    const needed = Math.max(0, forecast + safety - currentStock);
    const allocations = FARMERS
      .filter(f => f.primaryProduct === p.name)
      .slice(0, rand(2, 5))
      .map(f => ({ farmerId: f.id, farmerName: f.name, available: rand(50, f.totalCapacity), score: f.reliabilityScore, distance: `${rand(3,40)} km`, type: f.type }));
    const totalAllocated = allocations.reduce((a, al) => a + al.available, 0);
    return {
      id: `PR-${3000 + i}`,
      productId: p.id,
      product: p.name,
      forecast,
      currentStock,
      needed,
      safety,
      totalAllocated,
      status: pick(['Draft','Sent','Partially Accepted','Fully Accepted']),
      allocations,
    };
  });

// ─── QUALITY BATCHES ───
export const generateQualityBatches = () =>
  Array.from({ length: 30 }, (_, i) => {
    const farmer = FARMERS[rand(0, FARMERS.length - 1)];
    const product = PRODUCTS[rand(0, PRODUCTS.length - 1)];
    const declared = rand(50, 300);
    const actual = declared - rand(0, 10);
    const damage = rand(0, 15);
    const freshness = rand(70, 100) - damage;
    const quality = Math.round((freshness * 0.7 + (100 - damage) * 0.3));
    const status = quality >= 80 ? 'Approved' : quality >= 60 ? 'Partial' : 'Rejected';
    return {
      id: `QI-${6000 + i}`,
      farmerId: farmer.id,
      farmerName: farmer.name,
      clusterId: farmer.clusterId,
      clusterName: farmer.clusterName,
      product: product.name,
      declaredWeight: declared,
      actualWeight: actual,
      damage,
      freshness,
      quality,
      status,
      date: fmt(addDays(new Date(), -rand(0, 7))),
    };
  });

// ─── ANALYTICS ───
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const ANALYTICS = {
  monthlySales: months.map((m, i) => ({
    month: m,
    sales: rand(800000, 2000000),
    orders: rand(1500, 5000),
    wastage: rand(50, 200),
    procurement: rand(600000, 1500000),
  })),
  dailySales: Array.from({ length: 30 }, (_, i) => ({
    day: `Jun ${i + 1}`,
    sales: rand(40000, 180000),
    orders: rand(80, 350),
  })),
  productPerformance: PRODUCTS.map(p => ({
    product: p.name,
    sold: rand(200, 2000),
    revenue: rand(50000, 500000),
    wastage: rand(5, 80),
    category: p.category,
  })),
  clusterPerformance: CLUSTERS.map(c => ({
    cluster: c.name,
    received: rand(2000, 6000),
    approved: rand(1800, 5800),
    rejected: rand(50, 300),
    efficiency: rand(80, 99),
  })),
  warehouseEfficiency: WAREHOUSES.map(w => ({
    warehouse: w.name,
    capacity: w.capacity,
    used: rand(Math.floor(w.capacity * 0.4), Math.floor(w.capacity * 0.95)),
    throughput: rand(500, 3000),
  })),
  farmerReliability: [
    { score: '90-100', count: 42 },
    { score: '80-89',  count: 55 },
    { score: '70-79',  count: 31 },
    { score: '60-69',  count: 15 },
    { score: 'Below 60', count: 7 },
  ],
  demandForecast: PRODUCTS.slice(0, 6).map(p => ({
    product: p.name,
    currentDemand: rand(300, 1200),
    forecastedDemand: rand(300, 1500),
    variance: rand(-20, 30),
  })),
};

export default { PRODUCTS, WAREHOUSES, CLUSTERS, FARMERS, CUSTOMERS, ANALYTICS };
