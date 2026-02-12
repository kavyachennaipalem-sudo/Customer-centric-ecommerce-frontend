import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useCart = () =>
  useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await api.get("/cart");
      return res.data;
    },
  });

export const useAddToCart = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { product_id: number; quantity: number }) => {
      await api.post("/cart/add", payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
      // Show success message (you can replace this with a toast notification library)
      if (typeof window !== "undefined") {
        const event = new CustomEvent("cart-added", { detail: { message: "Item added to cart!" } });
        window.dispatchEvent(event);
      }
    },
    onError: (error: any) => {
      if (error.response?.status === 401) {
        // This will be handled by the component showing the auth modal
        throw error;
      }
    },
  });
};

export const useRemoveFromCart = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (cartItemId: number) => {
      await api.delete(`/cart/item/${cartItemId}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
      if (typeof window !== "undefined") {
        const event = new CustomEvent("cart-removed", { detail: { message: "Item removed from cart!" } });
        window.dispatchEvent(event);
      }
    },
    onError: (error: any) => {
      console.error("Error removing item from cart:", error);
    },
  });
};
