import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface SellerProfile {
  id: number;
  email?: string;
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  business_name?: string;
  business_address?: string;
  gst_number?: string;
  pan_number?: string;
  bank_account_number?: string;
  ifsc_code?: string;
  [key: string]: any;
}

export interface UpdateSellerProfileData {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  business_name?: string;
  business_address?: string;
  gst_number?: string;
  pan_number?: string;
  bank_account_number?: string;
  ifsc_code?: string;
}

export const useSellerProfile = () => {
  return useQuery({
    queryKey: ["seller-profile", "user-profile"],
    queryFn: async () => {
      try {
        const res = await api.get("/users/profile");
        return res.data || null;
      } catch (error: any) {
        console.error("Error fetching user profile:", error);
        // Return null on error, profile page will use auth context data
        return null;
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateSellerProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateSellerProfileData) => {
      const res = await api.put("/users/profile", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller-profile"] });
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
  });
};
