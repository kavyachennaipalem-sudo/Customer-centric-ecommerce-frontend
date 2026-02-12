import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useCreateAddress = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      await api.post("/addresses", data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["addresses"] }),
  });
};
