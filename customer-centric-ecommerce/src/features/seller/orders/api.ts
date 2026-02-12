// src/features/seller/orders/api.ts

import { api } from "@/lib/api"

export type SellerOrderItem = {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
  order_item_status_id: number
  product?: {
    id: number
    name: string
    image?: string
  }
}

export const fetchSellerOrders = async (): Promise<SellerOrderItem[]> => {
  try {
    const res = await api.get("/seller/orders")
    // Handle different response structures
    if (Array.isArray(res.data)) {
      return res.data
    } else if (res.data?.order_items || res.data?.items) {
      return res.data.order_items || res.data.items || []
    }
    return []
  } catch (error) {
    console.error("Error fetching seller orders:", error)
    return []
  }
}

export const fetchSellerOrderItem = async (id: number): Promise<SellerOrderItem | null> => {
  try {
    const res = await api.get(`/seller/order-items/${id}`)
    return res.data || null
  } catch (error) {
    console.error("Error fetching seller order item:", error)
    return null
  }
}

export const updateSellerOrderItemStatus = async (
  id: number,
  order_item_status_id: number
) => {
  const res = await api.put(`/seller/order-items/${id}/status`, {
    order_item_status_id
  })
  return res.data
}
