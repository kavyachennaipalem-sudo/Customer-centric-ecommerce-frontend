import { api } from "@/lib/api"

export type Order = {
  id: number
  user_id: number
  total_amount: number
  order_status_id: number
  created_at: string
  user?: {
    id: number
    name?: string
    email?: string
  }
  order_items?: Array<{
    id: number
    product_id: number
    quantity: number
    price: number
  }>
}

export const fetchOrders = async (): Promise<Order[]> => {
  try {
    const res = await api.get("/orders")
    return Array.isArray(res.data) ? res.data : res.data?.orders || res.data?.data || []
  } catch (error) {
    console.error("Error fetching orders:", error)
    return []
  }
}

export const fetchOrderById = async (id: number): Promise<Order | null> => {
  try {
    const res = await api.get(`/orders/${id}`)
    return res.data || null
  } catch (error) {
    console.error("Error fetching order:", error)
    return null
  }
}
