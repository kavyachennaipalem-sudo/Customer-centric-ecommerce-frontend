import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useMyOrders = () =>
  useQuery({
    queryKey: ["my-orders"],
    queryFn: async () => {
      const res = await api.get("/orders/my-orders");
      return res.data;
    },
  });
