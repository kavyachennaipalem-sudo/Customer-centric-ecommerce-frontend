import { Routes, Route } from "react-router-dom";
import { RequireAuth } from "./app/guards/RequireAuth";
import { RequireRole } from "./app/guards/RequireRole";

import AdminLayout from "./app/layouts/AdminLayout";
import SellerLayout from "./app/layouts/SellerLayout";
import CustomerLayout from "./app/layouts/CustomerLayout";

import Login from "./app/screens/auth/Login";
import Register from "./app/screens/auth/Register";
import UnauthorizedPage from "./app/components/UnauthorizedPage";

// Customer Pages
import LandingPage from "./app/screens/customer/LandingPage";
import ProductList from "./app/screens/customer/ProductList";
import ProductDetails from "./app/screens/customer/ProductDetails";
import Cart from "./app/screens/customer/Cart";
import Checkout from "./app/screens/customer/checkout/Checkout";
import OrderConfirmation from "./app/screens/customer/checkout/OrderConfirmation";
import MyOrders from "./app/screens/customer/orders/MyOrders";
import OrderDetails from "./app/screens/customer/orders/OrderDetails";
import CustomerDashboard from "./app/pages/customer/CustomerDashboard";
import CustomerProfilePage from "./app/pages/customer/CustomerProfilePage";

// Admin Pages
import AdminDashboard from "./app/pages/admin/AdminDashboard";
import AdminOrdersPage from "./app/pages/admin/AdminOrdersPage";
import AdminOrderDetailsPage from "./app/pages/admin/AdminOrderDetailsPage";
import AdminProductsPage from "./app/pages/admin/AdminProductsPage";
import AdminCategoriesPage from "./app/pages/admin/AdminCategoriesPage";
import AdminUsersPage from "./app/pages/admin/AdminUsersPage";
import AdminSellersPage from "./app/pages/admin/AdminSellersPage";
import AdminPaymentsPage from "./app/pages/admin/AdminPaymentsPage";
import AdminReportsPage from "./app/pages/admin/AdminReportsPage";
import AdminAnalyticsPage from "./app/pages/admin/AdminAnalyticsPage";
import AdminRolesPage from "./app/pages/admin/AdminRolesPage";
import AdminProfilePage from "./app/pages/admin/AdminProfilePage";
import AdminSettingsPage from "./app/pages/admin/AdminSettingsPage";

// Seller Pages
import SellerDashboard from "./app/pages/seller/SellerDashboard";
import SellerOrdersPage from "./app/pages/admin/seller/SellerOrdersPage";
import SellerOrderItemDetailsPage from "./app/pages/admin/seller/SellerOrderItemDetailsPage";
import SellerProductsPage from "./app/pages/seller/SellerProductsPage";
import SellerInventoryPage from "./app/pages/seller/SellerInventoryPage";
import SellerProfilePage from "./app/pages/seller/SellerProfilePage";

export default function App() {
  return (
    <Routes>
      {/* Public Routes - No authentication required */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Public Product Routes - Anyone can view */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/product/:id" element={<ProductDetails />} />

      {/* Customer Routes - Require authentication */}
      <Route
        path="/customer/*"
        element={
          <RequireAuth>
            <RequireRole role="customer">
              <CustomerLayout />
            </RequireRole>
          </RequireAuth>
        }
      >
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation/:id" element={<OrderConfirmation />} />
        <Route path="orders" element={<MyOrders />} />
        <Route path="orders/:id" element={<OrderDetails />} />
        <Route path="profile" element={<CustomerProfilePage />} />
      </Route>

      {/* Legacy routes - for backward compatibility */}
      <Route
        path="/cart"
        element={
          <RequireAuth>
            <CustomerLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Cart />} />
      </Route>
      <Route
        path="/checkout"
        element={
          <RequireAuth>
            <CustomerLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Checkout />} />
      </Route>
      <Route
        path="/orders"
        element={
          <RequireAuth>
            <RequireRole role="customer">
              <CustomerLayout />
            </RequireRole>
          </RequireAuth>
        }
      >
        <Route index element={<MyOrders />} />
        <Route path=":id" element={<OrderDetails />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <RequireAuth>
            <RequireRole role="admin">
              <AdminLayout />
            </RequireRole>
          </RequireAuth>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="orders/:id" element={<AdminOrderDetailsPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="sellers" element={<AdminSellersPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="roles" element={<AdminRolesPage />} />
        <Route path="profile" element={<AdminProfilePage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* Seller Routes */}
      <Route
        path="/seller/*"
        element={
          <RequireAuth>
            <RequireRole role="seller">
              <SellerLayout />
            </RequireRole>
          </RequireAuth>
        }
      >
        <Route index element={<SellerDashboard />} />
        <Route path="dashboard" element={<SellerDashboard />} />
        <Route path="products" element={<SellerProductsPage />} />
        <Route path="inventory" element={<SellerInventoryPage />} />
        <Route path="orders" element={<SellerOrdersPage />} />
        <Route path="orders/:id" element={<SellerOrderItemDetailsPage />} />
        <Route path="profile" element={<SellerProfilePage />} />
      </Route>
    </Routes>
  );
}
