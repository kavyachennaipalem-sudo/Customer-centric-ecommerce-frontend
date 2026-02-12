// src/features/seller/orders/useSellerOrderItem.ts

import { useQuery } from "@tanstack/react-query"
import { fetchSellerOrderItem } from "./api"

export const useSellerOrderItem = (id: number | string | undefined) => {
  return useQuery({
    queryKey: ["seller-order-item", id],
    queryFn: () => fetchSellerOrderItem(Number(id)),
    enabled: !!id && !isNaN(Number(id)),
  })
}
