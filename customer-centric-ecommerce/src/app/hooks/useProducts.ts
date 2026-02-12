import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useProducts = () =>
  useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await api.get("/products");
      return res.data;
    },
  });
