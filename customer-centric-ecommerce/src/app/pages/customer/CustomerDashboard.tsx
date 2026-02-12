import { Link } from "react-router-dom";
import { useAuth } from "@/lib/auth/AuthContext";
import { useMyOrders } from "@/app/hooks/order/useMyOrders";
import { Package, MapPin, Heart, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { getTheme } from "@/config/theme.config";

export default function CustomerDashboard() {
  const { user } = useAuth();
  const { data: orders, isLoading } = useMyOrders();
  const theme = getTheme("customer");

  const recentOrders = orders?.slice(0, 5) || [];
  const pendingOrders = orders?.filter((o: any) => o.order_status_id === 1) || [];
  const completedOrders = orders?.filter((o: any) => o.order_status_id === 3) || [];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className={`${theme.primaryLight} rounded-lg p-6 border ${theme.border}`}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back{user?.id ? `, User #${user.id}` : ""}!
        </h1>
        <p className="text-gray-600">Here's what's happening with your account</p>
      </div>

      {/* Order Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{orders?.length || 0}</p>
            </div>
            <div className={`${theme.primaryLight} p-3 rounded-full`}>
              <Package className={`w-6 h-6 ${theme.text}`} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Orders</p>
              <p className="text-2xl font-bold text-orange-600">{pendingOrders.length}</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-full">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed Orders</p>
              <p className="text-2xl font-bold text-green-600">{completedOrders.length}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
          </div>
          <div className="p-6">
            {isLoading ? (
              <div className="text-center py-8 text-gray-500">Loading orders...</div>
            ) : recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map((order: any) => (
                  <Link
                    key={order.id}
                    to={`/orders/${order.id}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">
                          ₹{order.total_amount?.toFixed(2) || "0.00"}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.order_status_id === 1
                            ? "bg-orange-100 text-orange-800"
                            : order.order_status_id === 3
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {order.order_status_id === 1
                            ? "Pending"
                            : order.order_status_id === 3
                            ? "Completed"
                            : "Processing"}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Package className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p>No orders yet</p>
                <Link
                  to="/products"
                  className={`mt-4 inline-block ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors`}
                >
                  Start Shopping
                </Link>
              </div>
            )}
            {orders && orders.length > 5 && (
              <Link
                to="/orders"
                className={`mt-4 block text-center ${theme.text} hover:underline font-medium`}
              >
                View All Orders →
              </Link>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-3">
            <Link
              to="/addresses"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
            >
              <MapPin className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">Manage Addresses</span>
            </Link>
            <Link
              to="/wishlist"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
            >
              <Heart className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">My Wishlist</span>
            </Link>
            <Link
              to="/customer/profile"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
            >
              <TrendingUp className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">Account Summary</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
