import { Link } from "react-router-dom";
import { Package, AlertTriangle, ShoppingBag, CheckCircle, TrendingUp, BarChart3 } from "lucide-react";
import { getTheme } from "@/config/theme.config";

export default function SellerDashboard() {
  const theme = getTheme("seller");

  // Mock data - replace with actual API calls
  const stats = {
    totalProducts: 24,
    lowStock: 3,
    assignedOrders: 12,
    pendingOrders: 8,
    completedOrders: 45,
    revenue: 42000,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Dashboard</h1>
        <p className="text-gray-600">Manage your products and orders</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
            <div className={`${theme.primaryLight} p-3 rounded-full`}>
              <Package className={`w-6 h-6 ${theme.text}`} />
            </div>
          </div>
          <Link
            to="/seller/products"
            className={`mt-4 text-sm ${theme.text} hover:underline font-medium`}
          >
            Manage Products →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-orange-600">{stats.lowStock}</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-full">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <Link
            to="/seller/inventory"
            className="mt-4 text-sm text-orange-600 hover:underline font-medium"
          >
            Check Inventory →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Assigned Orders</p>
              <p className="text-2xl font-bold text-blue-600">{stats.assignedOrders}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-full">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <Link
            to="/seller/orders"
            className="mt-4 text-sm text-blue-600 hover:underline font-medium"
          >
            View Orders →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Revenue</p>
              <p className="text-2xl font-bold text-green-600">₹{stats.revenue.toLocaleString()}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Status Overview */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Order Status Overview</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">Pending Orders</span>
              </div>
              <span className="text-xl font-bold text-blue-600">{stats.pendingOrders}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900">Completed Orders</span>
              </div>
              <span className="text-xl font-bold text-green-600">{stats.completedOrders}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-3">
            <Link
              to="/seller/products"
              className={`flex items-center space-x-3 p-4 border ${theme.border} rounded-lg hover:bg-green-50 transition-colors`}
            >
              <Package className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">Manage Products</span>
            </Link>
            <Link
              to="/seller/inventory"
              className={`flex items-center space-x-3 p-4 border ${theme.border} rounded-lg hover:bg-green-50 transition-colors`}
            >
              <BarChart3 className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">Inventory Management</span>
            </Link>
            <Link
              to="/seller/orders"
              className={`flex items-center space-x-3 p-4 border ${theme.border} rounded-lg hover:bg-green-50 transition-colors`}
            >
              <ShoppingBag className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">View Assigned Orders</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Sales Graph Placeholder */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Sales Overview</h2>
        </div>
        <div className="p-6">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p>Sales graph will be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
