# Green Cart - Smart Organic Supply Chain

Green Cart is a comprehensive, React-based web application that simulates a complete farm-to-home organic supply chain. It connects Farmers, Cluster Zones, Warehouses, Delivery Partners, and Customers into a single, unified digital ecosystem.

## 🌟 Key Features

1. **Customer Portal**: Browse organic products, manage cart, checkout with dynamic delivery and discounts, and track orders in real time.
2. **Farmer Portal**: Manage stock availability, predict harvest dates, and accept/reject procurement requests.
3. **Cluster Zone Dashboard**: Perform quality inspections on incoming batches from farmers using adjustable metrics (damage, freshness, weight) to determine acceptance.
4. **Warehouse Management**: Centralized inventory tracking, FIFO deductions, spoilage monitoring, and capacity validation. Includes an AI-powered procurement engine.
5. **Delivery Dashboard**: Manage active and unassigned deliveries, update real-time transit status, and auto-sync with customer orders.
6. **Admin & Simulations**: Monitor platform KPIs and trigger real-time edge-case simulations (e.g., Demand Spikes, Farmer Shortages, Warehouse Overflow, Delivery Failures) to test the supply chain resilience.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔐 Authentication (Demo)
The application uses a role-based access system. During the demo, you can log in using the mock credentials:
- **Email**: `demo@greencart.com`
- **Password**: `demo123`

Select any role on the login screen and use these credentials to explore the different portals.

## 🏗️ Architecture

- **React + Vite**: Fast, modern frontend.
- **Tailwind CSS**: Utility-first styling for a beautiful, responsive UI.
- **Context API (`StoreContext.jsx`)**: Acts as the central state manager and backend simulation layer. Handles inventory deduction, order routing, procurement forecasting, and real-time simulations.
- **React Router**: Protects routes based on active user roles and manages navigation.

## 🛡️ Role-Based Data Flow

1. **Farmer** adds stock -> 
2. **Warehouse** AI algorithm requests stock -> 
3. **Farmer** accepts request -> 
4. **Cluster** inspects batch and approves -> 
5. Stock enters **Warehouse** Inventory -> 
6. **Customer** buys stock -> 
7. **Delivery** partner completes the last-mile delivery.

All actions are tightly coupled in the `StoreContext` to prevent race conditions, ensure FIFO principles, and maintain consistent state across all users.
