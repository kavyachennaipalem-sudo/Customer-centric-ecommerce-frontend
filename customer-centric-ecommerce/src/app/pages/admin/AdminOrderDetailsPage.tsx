import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useOrders } from "@/features/admin/orders/useOrders";
import { useUpdateOrderStatus } from "@/features/admin/orders/useUpdateOrderStatus";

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
    1: "bg-yellow-100 text-yellow-800 border-yellow-200",
    2: "bg-blue-100 text-blue-800 border-blue-200",
    3: "bg-purple-100 text-purple-800 border-purple-200",
    4: "bg-green-100 text-green-800 border-green-200",
    5: "bg-red-100 text-red-800 border-red-200"
  };
  return colorMap[statusId] || "bg-gray-100 text-gray-800 border-gray-200";
};

export default function AdminOrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = getTheme("admin");
  const { data: ordersData, isLoading, isError } = useOrders();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateOrderStatus();
  const [status, setStatus] = useState<number>(1);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // Get order from the list
  const orders = useMemo(() => {
    if (!ordersData) return [];
    if (Array.isArray(ordersData)) {
      return ordersData;
    } else if (typeof ordersData === 'object') {
      return (ordersData as any).orders || (ordersData as any).data || [];
    }
    return [];
  }, [ordersData]);

  const order = useMemo(() => {
    if (!id) return null;
    return orders.find((o: any) => o.id === Number(id)) || null;
  }, [orders, id]);

  useEffect(() => {
    if (order?.order_status_id) {
      setStatus(order.order_status_id);
    }
  }, [order]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <p className="text-red-600 mb-4">Order not found or error loading order details.</p>
            <button
              onClick={() => navigate("/admin/orders")}
              className={`${theme.primary} text-white px-6 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium`}
            >
              Back to Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleUpdate = () => {
    updateStatus(
      { id: order.id, order_status_id: status },
      {
        onSuccess: () => {
          setUpdateSuccess(true);
          setTimeout(() => setUpdateSuccess(false), 3000);
        }
      }
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/admin/orders")}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order #{order.id}</h1>
          <p className="text-gray-600">View and manage order details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Information */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Order Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Order ID</p>
                  <p className="text-lg font-semibold text-gray-900">#{order.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">User</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {order.user?.name || order.user?.email || `User #${order.user_id}`}
                  </p>
                  {order.user?.email && (
                    <p className="text-sm text-gray-500">{order.user.email}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                  <p className="text-lg font-semibold text-gray-900">
                    ₹{typeof order.total_amount === 'number' 
                      ? order.total_amount.toFixed(2) 
                      : typeof order.total_amount === 'string' 
                      ? parseFloat(order.total_amount || '0').toFixed(2)
                      : '0.00'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Order Date</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {order.created_at 
                      ? new Date(order.created_at).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Current Status</p>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(order.order_status_id)}`}>
                  {getStatusLabel(order.order_status_id)}
                </span>
              </div>

              {/* Status Update */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3">Update Status</p>
        <div className="flex gap-4 items-center">
          <select
            value={status}
            onChange={(e) => setStatus(Number(e.target.value))}
                    className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value={1}>Pending</option>
            <option value={2}>Confirmed</option>
            <option value={3}>Shipped</option>
            <option value={4}>Delivered</option>
            <option value={5}>Cancelled</option>
          </select>
          <button
            onClick={handleUpdate}
                    disabled={isUpdating || status === order.order_status_id}
                    className={`${theme.primary} text-white px-6 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2`}
                  >
                    {isUpdating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
            Update Status
                      </>
                    )}
                  </button>
                </div>
                {updateSuccess && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-sm text-green-800">Status updated successfully!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Items */}
          {order.order_items && order.order_items.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Order Items</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {order.order_items.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Product #{item.product_id}</p>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900">
                        ₹{typeof item.price === 'number' 
                          ? item.price.toFixed(2) 
                          : typeof item.price === 'string' 
                          ? parseFloat(item.price || '0').toFixed(2)
                          : '0.00'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
            </div>
            <div className="p-6 space-y-3">
              <button
                className={`w-full ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium text-sm`}
              >
                View Invoice
              </button>
              <button
                className="w-full border border-gray-300 text-white px-4 py-2 rounded-md hover:bg-gray-50 transition-colors font-medium text-sm"
              >
                Send Email
          </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
