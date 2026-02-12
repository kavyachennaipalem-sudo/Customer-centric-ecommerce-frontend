// src/app/pages/customer/MyOrdersPage.tsx

import { Link } from "react-router-dom"
import { useMyOrders } from "@/features/customer/orders/useMyOrders"

export default function MyOrdersPage() {
  const { data, isLoading, isError } = useMyOrders()

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Failed to load orders</p>

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Orders</h1>

      <div className="rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {data?.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-3">
                  <Link to={`/orders/${order.id}`}>
                    {order.id}
                  </Link>
                </td>
                <td className="p-3">₹ {order.total_amount}</td>
                <td className="p-3">{order.order_status_id}</td>
                <td className="p-3">
                  {new Date(order.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
