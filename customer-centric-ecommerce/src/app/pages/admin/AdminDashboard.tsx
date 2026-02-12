import { Link } from "react-router-dom";
import { Users, ShoppingBag, DollarSign, AlertCircle, FileText, BarChart3, Clock } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useAdminDashboardStats, useRecentActivities } from "@/app/hooks/admin/useAdminDashboard";

export default function AdminDashboard() {
  const theme = getTheme("admin");
  const { data: stats, isLoading: isLoadingStats } = useAdminDashboardStats();
  const { data: recentActivities, isLoading: isLoadingActivities } = useRecentActivities();

  const dashboardStats = stats || {
    totalUsers: 0,
    totalSellers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingPayments: 0,
  };

  const activities = recentActivities || [];

  if (isLoadingStats || isLoadingActivities) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of your e-commerce platform</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of your e-commerce platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalUsers}</p>
            </div>
            <div className={`${theme.primaryLight} p-3 rounded-full`}>
              <Users className={`w-6 h-6 ${theme.text}`} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Sellers</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalSellers}</p>
            </div>
            <div className={`${theme.primaryLight} p-3 rounded-full`}>
              <Users className={`w-6 h-6 ${theme.text}`} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalOrders}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-full">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <Link
            to="/admin/orders"
            className="mt-4 text-sm text-blue-600 hover:underline font-medium"
          >
            View Orders →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                ₹{typeof dashboardStats.totalRevenue === 'number' 
                  ? dashboardStats.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                  : '0.00'}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports Overview */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Reports Overview</h2>
          </div>
          <div className="p-6 space-y-3">
            <Link
              to="/admin/reports"
              className={`flex items-center space-x-3 p-4 border ${theme.border} rounded-lg hover:bg-purple-50 transition-colors`}
            >
              <FileText className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">View Reports</span>
            </Link>
            <Link
              to="/admin/analytics"
              className={`flex items-center space-x-3 p-4 border ${theme.border} rounded-lg hover:bg-purple-50 transition-colors`}
            >
              <BarChart3 className={`w-5 h-5 ${theme.text}`} />
              <span className="font-medium text-gray-900">Analytics</span>
            </Link>
            <Link
              to="/admin/payments"
              className="flex items-center space-x-3 p-4 border border-orange-200 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <div>
                <span className="font-medium text-gray-900">Pending Payments</span>
                <p className="text-sm text-gray-600">{dashboardStats.pendingPayments} payments need verification</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 lg:col-span-2">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activities</h2>
          </div>
          <div className="p-6">
            {activities.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">No recent activities</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className={`${theme.primaryLight} p-2 rounded-full`}>
                      <Clock className={`w-4 h-4 ${theme.text}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Analytics Graph Placeholder */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Analytics Overview</h2>
        </div>
        <div className="p-6">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p>Analytics graphs will be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
