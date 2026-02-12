// src/features/seller/orders/useSellerOrders.ts

import { useQuery } from "@tanstack/react-query"
import { fetchSellerOrders } from "./api"

export const useSellerOrders = () => {
  return useQuery({
    queryKey: ["seller-orders"],
    queryFn: fetchSellerOrders
  })
}
