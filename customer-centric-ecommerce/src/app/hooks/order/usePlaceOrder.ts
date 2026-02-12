import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const usePlaceOrder = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      address_id: number;
      payment_method: string;
    }) => {
      const res = await api.post("/orders/place", payload);
      return res.data;
    },
    onSuccess: () => {
      // Invalidate cart and orders queries
      qc.invalidateQueries({ queryKey: ["cart"] });
      qc.invalidateQueries({ queryKey: ["my-orders"] });
    },
  });
};