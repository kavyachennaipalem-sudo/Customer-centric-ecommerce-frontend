// src/features/seller/orders/useUpdateSellerOrderItem.ts

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateSellerOrderItemStatus } from "./api"

export const useUpdateSellerOrderItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: number }) =>
      updateSellerOrderItemStatus(id, status),

    onSuccess: (_, variables) => {
      // Invalidate both the orders list and the specific order item
      queryClient.invalidateQueries({ queryKey: ["seller-orders"] })
      queryClient.invalidateQueries({ queryKey: ["seller-order-item", variables.id] })
    }
  })
}
