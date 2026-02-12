import { useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/api"

type Payload = {
  id: number
  order_status_id: number
}

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, order_status_id }: Payload) => {
      const res = await api.put(`/orders/${id}/status`, {
        order_status_id
      })
      return res.data
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] })
      queryClient.invalidateQueries({ queryKey: ["admin-order", variables.id] })
    }
  })
}
