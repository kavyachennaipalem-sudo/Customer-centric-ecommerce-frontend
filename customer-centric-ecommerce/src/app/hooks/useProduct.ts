import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useProduct = (id: string) =>
  useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await api.get(`/products/${id}`);
      return res.data;
    },
  });
