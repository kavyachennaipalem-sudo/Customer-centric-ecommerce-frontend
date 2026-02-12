// src/app/pages/seller/SellerOrderItemDetailsPage.tsx

import { useParams, useNavigate } from "react-router-dom"
import { useSellerOrderItem } from "@/features/seller/orders/useSellerOrderItem"
import { useUpdateSellerOrderItem } from "@/features/seller/orders/useUpdateSellerOrderItem"
import { useState, useEffect } from "react"
import { getTheme } from "@/config/theme.config"
import { ArrowLeft, Package, CheckCircle, XCircle } from "lucide-react"

const getStatusLabel = (statusId: number): string => {
  const statusMap: Record<number, string> = {
    1: "Placed",
    2: "Processing",
    3: "Shipped",
    4: "Delivered",
    5: "Cancelled"
  }
  return statusMap[statusId] || `Status ${statusId}`
}

const getStatusColor = (statusId: number): string => {
  const colorMap: Record<number, string> = {
    1: "bg-blue-100 text-blue-800 border-blue-200",
    2: "bg-yellow-100 text-yellow-800 border-yellow-200",
    3: "bg-purple-100 text-purple-800 border-purple-200",
    4: "bg-green-100 text-green-800 border-green-200",
    5: "bg-red-100 text-red-800 border-red-200"
  }
  return colorMap[statusId] || "bg-gray-100 text-gray-800 border-gray-200"
}

export default function SellerOrderItemDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const theme = getTheme("seller")
  const { data: item, isLoading, isError } = useSellerOrderItem(id)
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateSellerOrderItem()

  const [status, setStatus] = useState<number>(1)
  const [updateSuccess, setUpdateSuccess] = useState(false)

  useEffect(() => {
    if (item?.order_item_status_id) {
      setStatus(item.order_item_status_id)
    }
  }, [item])

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading order item details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (isError || !item) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Order Item Not Found</h2>
            <p className="text-gray-600 mb-6">The order item you're looking for doesn't exist or has been removed.</p>
            <button
              onClick={() => navigate("/seller/orders")}
              className={`${theme.primary} text-white px-6 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium`}
            >
              Back to Orders
            </button>
          </div>
        </div>
      </div>
    )
  }

  const allowedTransitions: Record<number, { value: number; label: string }[]> = {
    1: [
      { value: 2, label: "Processing" },
      { value: 5, label: "Cancelled" }
    ],
    2: [
      { value: 3, label: "Shipped" },
      { value: 5, label: "Cancelled" }
    ],
    3: [
      { value: 4, label: "Delivered" }
    ],
    4: [],
    5: []
  }

  const nextStatuses = allowedTransitions[item.order_item_status_id] || []

  const handleUpdate = () => {
    updateStatus(
      { id: item.id, status },
      {
        onSuccess: () => {
          setUpdateSuccess(true)
          setTimeout(() => setUpdateSuccess(false), 3000)
        }
      }
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/seller/orders")}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order Item #{item.id}</h1>
          <p className="text-gray-600">View and update order item status</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Order Item Details</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Order ID</p>
              <p className="text-lg font-semibold text-gray-900">#{item.order_id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Product ID</p>
              <p className="text-lg font-semibold text-gray-900">#{item.product_id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Quantity</p>
              <p className="text-lg font-semibold text-gray-900">{item.quantity} {item.quantity === 1 ? 'unit' : 'units'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Price</p>
              <p className="text-lg font-semibold text-gray-900">
                ₹{typeof item.price === 'number' 
                  ? item.price.toFixed(2) 
                  : typeof item.price === 'string' 
                  ? parseFloat(item.price || '0').toFixed(2)
                  : '0.00'}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Current Status</p>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(item.order_item_status_id)}`}>
              {getStatusLabel(item.order_item_status_id)}
            </span>
          </div>

          {nextStatuses.length > 0 && (
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">Update Status</p>
              <div className="flex gap-4 items-center">
                <select
                  value={status}
                  onChange={(e) => setStatus(Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {nextStatuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleUpdate}
                  disabled={isUpdating || status === item.order_item_status_id}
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
          )}

          {nextStatuses.length === 0 && (
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-600">
                <Package className="w-5 h-5" />
                <p>No further status transitions are allowed for this order item.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
