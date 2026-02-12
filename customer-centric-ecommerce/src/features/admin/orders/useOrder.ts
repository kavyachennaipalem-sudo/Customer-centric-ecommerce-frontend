import { useQuery } from "@tanstack/react-query"
import { fetchOrderById } from "./api"

export const useOrder = (id: number | string | undefined) => {
  return useQuery({
    queryKey: ["admin-order", id],
    queryFn: () => fetchOrderById(Number(id)),
    enabled: !!id && !isNaN(Number(id)),
  })
}
