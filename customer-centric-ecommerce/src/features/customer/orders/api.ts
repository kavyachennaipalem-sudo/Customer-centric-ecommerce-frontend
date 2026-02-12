// src/features/customer/orders/api.ts

import axios from "@/lib/api"

export type MyOrder = {
  id: number
  total_amount: number
  order_status_id: number
  created_at: string
}

export const fetchMyOrders = async (): Promise<MyOrder[]> => {
  const { data } = await axios.get("/orders/my-orders")
  return data
}

export const downloadInvoice = async (orderId: number) => {
  const response = await axios.get(`/orders/${orderId}/invoice`, {
    responseType: "blob"
  })

  const blob = new Blob([response.data], { type: "application/pdf" })
  const url = window.URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = `invoice-${orderId}.pdf`
  link.click()

  window.URL.revokeObjectURL(url)
}
