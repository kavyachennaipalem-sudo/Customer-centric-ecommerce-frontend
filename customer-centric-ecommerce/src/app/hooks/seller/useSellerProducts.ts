import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useSellerProducts = () => {
  return useQuery({
    queryKey: ["seller-products"],
    queryFn: async () => {
      try {
        const res = await api.get("/seller/products");
        return res.data || [];
      } catch (error) {
        console.error("Error fetching seller products:", error);
        // Return empty array instead of throwing to prevent white screen
        return [];
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useDeleteProduct = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (productId: number) => {
      await api.delete(`/seller/products/${productId}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["seller-products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
