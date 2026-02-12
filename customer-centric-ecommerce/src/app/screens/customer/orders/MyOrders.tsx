import { useMyOrders } from "@/app/hooks/order/useMyOrders";
import { Link } from "react-router-dom";
import { Package, Calendar, DollarSign, ArrowRight } from "lucide-react";

const getStatusColor = (status: string) => {
  const statusLower = status?.toLowerCase() || "";
  if (statusLower.includes("pending") || statusLower.includes("processing")) {
    return "bg-yellow-100 text-yellow-800";
  }
  if (statusLower.includes("confirmed") || statusLower.includes("shipped")) {
    return "bg-blue-100 text-blue-800";
  }
  if (statusLower.includes("delivered") || statusLower.includes("completed")) {
    return "bg-green-100 text-green-800";
  }
  if (statusLower.includes("cancelled") || statusLower.includes("failed")) {
    return "bg-red-100 text-red-800";
  }
  return "bg-gray-100 text-gray-800";
};

export default function MyOrders() {
  const { data, isLoading, isError } = useMyOrders();

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600">Failed to load orders. Please try again later.</p>
        </div>
      </div>
    );
  }

  const ordersList = Array.isArray(data) ? data : data?.orders || data?.data || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">View and track all your orders</p>
      </div>

      {ordersList.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h2>
          <p className="text-gray-600 mb-6">You haven't placed any orders yet.</p>
          <Link
            to="/"
            className="inline-block bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-medium"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {ordersList.map((order: any) => {
            const orderDate = order.created_at
              ? new Date(order.created_at).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "N/A";
            const status = order.OrderStatus?.name || order.status || "Unknown";
            const totalAmount = typeof order.total_amount === 'number'
              ? order.total_amount
              : parseFloat(order.total_amount || '0');

            return (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Package className="w-5 h-5 text-gray-400" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        Order #{order.id}
                      </h3>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(status)}`}>
                        {status}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Placed on {orderDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-semibold text-gray-900">
                          Total: ₹{totalAmount.toFixed(2)}
                        </span>
                      </div>
                      {order.order_items && order.order_items.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-600">
                            {order.order_items.length} {order.order_items.length === 1 ? 'item' : 'items'}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/customer/orders/${order.id}`}
                      className="flex items-center gap-2 bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-medium"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
