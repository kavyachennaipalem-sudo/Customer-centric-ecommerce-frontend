import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useOrderDetails = (id: string) =>
  useQuery({
    queryKey: ["order-details", id],
    queryFn: async () => {
      const res = await api.get(`/orders/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
