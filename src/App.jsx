import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Toast } from './components/ui/UIKit';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';
import CustomerLayout from './components/layout/CustomerLayout';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';

// Customer
import CustomerHome from './pages/customer/Home';
import Cart from './pages/customer/Cart';
import OrderTracking from './pages/customer/OrderTracking';
import Wishlist from './pages/customer/Wishlist';

// Farmer
import FarmerDashboard from './pages/farmer/Dashboard';
import FarmerStock from './pages/farmer/Stock';

// Cluster
import ClusterDashboard from './pages/cluster/Dashboard';
import ClusterInspection from './pages/cluster/Inspection';

// Warehouse
import WarehouseDashboard from './pages/warehouse/Dashboard';
import WarehouseProcurement from './pages/warehouse/Procurement';
import WarehouseInventory from './pages/warehouse/Inventory';
import WarehouseOrders from './pages/warehouse/Orders';

// Delivery
import DeliveryDashboard from './pages/delivery/Dashboard';

// Admin
import AdminDashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/Orders';
import AdminAnalytics from './pages/admin/Analytics';
import AdminSimulation from './pages/admin/Simulation';
import AdminFarmers from './pages/admin/Farmers';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Toast />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />

          {/* Customer */}
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<CustomerHome />} />
            <Route path="cart" element={<Cart />} />
            <Route path="tracking" element={<OrderTracking />} />
            <Route path="wishlist" element={<Wishlist />} />
          </Route>

          {/* Farmer */}
          <Route path="/farmer" element={<DashboardLayout role="farmer" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<FarmerDashboard />} />
            <Route path="stock" element={<FarmerStock />} />
          </Route>

          {/* Cluster Zone */}
          <Route path="/cluster" element={<DashboardLayout role="cluster" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<ClusterDashboard />} />
            <Route path="inspection" element={<ClusterInspection />} />
          </Route>

          {/* Warehouse */}
          <Route path="/warehouse" element={<DashboardLayout role="warehouse" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<WarehouseDashboard />} />
            <Route path="procurement" element={<WarehouseProcurement />} />
            <Route path="inventory" element={<WarehouseInventory />} />
            <Route path="orders" element={<WarehouseOrders />} />
          </Route>

          {/* Delivery */}
          <Route path="/delivery" element={<DashboardLayout role="delivery" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DeliveryDashboard />} />
          </Route>

          {/* Admin */}
          <Route path="/admin" element={<DashboardLayout role="admin" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="simulation" element={<AdminSimulation />} />
            <Route path="farmers" element={<AdminFarmers />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
