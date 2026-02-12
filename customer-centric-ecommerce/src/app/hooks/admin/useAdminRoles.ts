import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface Role {
  id: number;
  name: string;
  description?: string;
  users?: Array<{
    id: number;
    email: string;
    name?: string;
  }>;
}

export interface UpdateUserRoleData {
  role_id: number;
}

export const useAdminRoles = () => {
  return useQuery({
    queryKey: ["admin-roles"],
    queryFn: async () => {
      try {
        // Try to get roles endpoint, fallback to hardcoded roles
        const res = await api.get("/roles").catch(() => null);
        if (res?.data) {
          return Array.isArray(res.data) ? res.data : res.data?.roles || res.data?.data || [];
        }
        // Fallback: return default roles
        return [
          { id: 1, name: "customer", description: "Customer role with basic shopping access" },
          { id: 2, name: "seller", description: "Seller role with product management access" },
          { id: 3, name: "admin", description: "Admin role with full system access" },
        ];
      } catch (error) {
        console.error("Error fetching roles:", error);
        // Return default roles on error
        return [
          { id: 1, name: "customer", description: "Customer role with basic shopping access" },
          { id: 2, name: "seller", description: "Seller role with product management access" },
          { id: 3, name: "admin", description: "Admin role with full system access" },
        ];
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateUserRole = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, roleId }: { userId: number; roleId: number }) => {
      const res = await api.put(`/admin/users/${userId}/role`, { role_id: roleId }).catch(() =>
        api.put(`/users/${userId}`, { role_id: roleId })
      );
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-roles"] });
      qc.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });
};
