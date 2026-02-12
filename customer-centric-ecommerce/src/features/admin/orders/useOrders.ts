import { useQuery } from "@tanstack/react-query"
import { fetchOrders } from "./api"

export const useOrders = () => {
  return useQuery({
    queryKey: ["admin-orders"],
    queryFn: fetchOrders
  })
}
