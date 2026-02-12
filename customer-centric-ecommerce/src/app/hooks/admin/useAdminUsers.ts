import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface AdminUser {
  id: number;
  email: string;
  name?: string;
  phone?: string;
  role?: string;
  role_id?: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface UpdateUserData {
  name?: string;
  phone?: string;
  role_id?: number;
  is_active?: boolean;
}

export const useAdminUsers = () => {
  return useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      try {
        // Try admin users endpoint first, fallback to users
        const res = await api.get("/admin/users").catch(() => api.get("/users"));
        // Handle different response structures
        if (Array.isArray(res.data)) {
          return res.data;
        } else if (res.data?.users || res.data?.data) {
          return res.data.users || res.data.data || [];
        }
        return [];
      } catch (error) {
        console.error("Error fetching admin users:", error);
        return [];
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateAdminUser = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateUserData }) => {
      const res = await api.put(`/admin/users/${id}`, data).catch(() => 
        api.put(`/users/${id}`, data)
      );
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });
};

export const useDeleteAdminUser = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (userId: number) => {
      await api.delete(`/admin/users/${userId}`).catch(() => 
        api.delete(`/users/${userId}`)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });
};
