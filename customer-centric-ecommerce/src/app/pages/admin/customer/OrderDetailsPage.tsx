// src/app/pages/customer/OrderDetailsPage.tsx

import { useParams } from "react-router-dom"
import { useMyOrders } from "@/features/customer/orders/useMyOrders"
import { downloadInvoice } from "@/features/customer/orders/api"

export default function OrderDetailsPage() {
  const { id } = useParams()
  const { data } = useMyOrders()

  const order = data?.find((o) => o.id === Number(id))

  if (!order) return <p>Order not found</p>

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">
        Order #{order.id}
      </h1>

      <div className="rounded-xl border p-6 space-y-4">
        <p><strong>Total:</strong> ₹ {order.total_amount}</p>
        <p><strong>Status:</strong> {order.order_status_id}</p>
        <p>
          <strong>Date:</strong>{" "}
          {new Date(order.created_at).toLocaleString()}
        </p>

        <button
          onClick={() => downloadInvoice(order.id)}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Download Invoice (PDF)
        </button>
      </div>
    </div>
  )
}
