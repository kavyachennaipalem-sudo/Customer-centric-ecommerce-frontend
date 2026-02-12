import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useAddresses = () =>
  useQuery({
    queryKey: ["addresses"],
    queryFn: async () => {
      const res = await api.get("/addresses");
      return res.data;
    },
  });
