// src/app/pages/customer/OrderSuccessPage.tsx

import { useParams } from "react-router-dom"

export default function OrderSuccessPage() {
  const { id } = useParams()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
      <h1 className="text-4xl font-bold text-green-600">
        Payment Successful
      </h1>

      <p className="text-lg">
        Your order #{id} has been confirmed.
      </p>

      <a
        href={`/orders/${id}`}
        className="px-6 py-3 bg-black text-white rounded"
      >
        View Order Details
      </a>
    </div>
  )
}
