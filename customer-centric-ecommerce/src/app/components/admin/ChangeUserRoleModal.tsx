import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useUpdateUserRole, useAdminRoles } from "@/app/hooks/admin/useAdminRoles";

interface ChangeUserRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onSuccess?: () => void;
}

export default function ChangeUserRoleModal({
  isOpen,
  onClose,
  user,
  onSuccess,
}: ChangeUserRoleModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<number>(user?.role_id || 1);
  const theme = getTheme("admin");
  const updateUserRole = useUpdateUserRole();
  const { data: roles } = useAdminRoles();

  useEffect(() => {
    if (user?.role_id) {
      setSelectedRoleId(user.role_id);
    }
  }, [user]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!user || selectedRoleId === user.role_id) {
      onClose();
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      await updateUserRole.mutateAsync({
        userId: user.id,
        roleId: selectedRoleId,
      });

      onClose();
      onSuccess?.();
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to update user role. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const rolesList = Array.isArray(roles) ? roles : [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Change User Role</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              User
            </label>
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="font-medium text-gray-900">{user?.name || user?.email || `User #${user?.id}`}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Role
            </label>
            <div className="p-3 bg-gray-50 rounded-md">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                user?.role_id === 3 ? "bg-purple-100 text-purple-800" :
                user?.role_id === 2 ? "bg-green-100 text-green-800" :
                "bg-blue-100 text-blue-800"
              }`}>
                {user?.role_id === 3 ? "Admin" :
                 user?.role_id === 2 ? "Seller" :
                 user?.role_id === 1 ? "Customer" : "Unknown"}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Role *
            </label>
            <select
              value={selectedRoleId}
              onChange={(e) => setSelectedRoleId(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {rolesList.map((role: any) => (
                <option key={role.id} value={role.id}>
                  {role.name?.charAt(0).toUpperCase() + role.name?.slice(1) || `Role ${role.id}`}
                </option>
              ))}
              {rolesList.length === 0 && (
                <>
                  <option value={1}>Customer</option>
                  <option value={2}>Seller</option>
                  <option value={3}>Admin</option>
                </>
              )}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Changing a user's role will affect their access permissions immediately.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-white hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || selectedRoleId === user?.role_id}
              className={`flex-1 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isSubmitting ? "Updating..." : "Update Role"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
