import { Link } from "react-router-dom";
import { useMemo } from "react";
import { ShoppingBag, Eye } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useOrders } from "@/features/admin/orders/useOrders";

const getStatusLabel = (statusId: number): string => {
  const statusMap: Record<number, string> = {
    1: "Pending",
    2: "Confirmed",
    3: "Shipped",
    4: "Delivered",
    5: "Cancelled"
  };
  return statusMap[statusId] || `Status ${statusId}`;
};

const getStatusColor = (statusId: number): string => {
  const colorMap: Record<number, string> = {
    1: "bg-yellow-100 text-yellow-800",
    2: "bg-blue-100 text-blue-800",
    3: "bg-purple-100 text-purple-800",
    4: "bg-green-100 text-green-800",
    5: "bg-red-100 text-red-800"
  };
  return colorMap[statusId] || "bg-gray-100 text-gray-800";
};

export default function AdminOrdersPage() {
  const theme = getTheme("admin");
  const { data, isLoading, isError, error } = useOrders();

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
          <p className="text-gray-600">View and manage all orders</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
          <p className="text-gray-600">View and manage all orders</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <p className="text-red-600 mb-2">Error loading orders. Please try again.</p>
            {error && (
              <p className="text-sm text-gray-500">
                {error instanceof Error ? error.message : String(error)}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  const orders = useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data)) {
      return data;
    } else if (typeof data === 'object') {
      return (data as any).orders || (data as any).data || [];
    }
    return [];
  }, [data]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
        <p className="text-gray-600">View and manage all orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No Orders Found</h2>
            <p className="text-gray-600">There are no orders in the system yet.</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {order.user?.name || order.user?.email || `User #${order.user_id}`}
                      </div>
                      {order.user?.email && (
                        <div className="text-sm text-gray-500">{order.user.email}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        ₹{typeof order.total_amount === 'number' 
                          ? order.total_amount.toFixed(2) 
                          : typeof order.total_amount === 'string' 
                          ? parseFloat(order.total_amount || '0').toFixed(2)
                          : '0.00'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.order_status_id)}`}>
                        {getStatusLabel(order.order_status_id)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {order.created_at 
                          ? new Date(order.created_at).toLocaleDateString()
                          : "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        to={`/admin/orders/${order.id}`}
                        className={`inline-flex items-center gap-1 ${theme.text} hover:underline`}
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
