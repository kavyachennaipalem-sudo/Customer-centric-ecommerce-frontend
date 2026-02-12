// src/features/customer/orders/useMyOrders.ts

import { useQuery } from "@tanstack/react-query"
import { fetchMyOrders } from "./api"

export const useMyOrders = () => {
  return useQuery({
    queryKey: ["my-orders"],
    queryFn: fetchMyOrders
  })
}
