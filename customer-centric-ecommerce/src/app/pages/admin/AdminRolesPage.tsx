import { useState, useMemo } from "react";
import { Shield, Users, Edit, CheckCircle } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useAdminRoles } from "@/app/hooks/admin/useAdminRoles";
import { useAdminUsers } from "@/app/hooks/admin/useAdminUsers";
import ChangeUserRoleModal from "@/app/components/admin/ChangeUserRoleModal";

const getRoleLabel = (roleName: string): string => {
  return roleName?.charAt(0).toUpperCase() + roleName?.slice(1) || "Unknown";
};

const getRoleColor = (roleName: string): string => {
  const name = roleName?.toLowerCase() || "";
  if (name === "admin") return "bg-purple-100 text-purple-800 border-purple-200";
  if (name === "seller") return "bg-green-100 text-green-800 border-green-200";
  if (name === "customer") return "bg-blue-100 text-blue-800 border-blue-200";
  return "bg-gray-100 text-gray-800 border-gray-200";
};

const getRoleIcon = (roleName: string) => {
  const name = roleName?.toLowerCase() || "";
  if (name === "admin") return <Shield className="w-5 h-5" />;
  if (name === "seller") return <Users className="w-5 h-5" />;
  return <Users className="w-5 h-5" />;
};

export default function AdminRolesPage() {
  const theme = getTheme("admin");
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const { data: roles, isLoading: isLoadingRoles } = useAdminRoles();
  const { data: users, isLoading: isLoadingUsers } = useAdminUsers();

  const rolesList = useMemo(() => {
    if (Array.isArray(roles)) {
      return roles;
    }
    return [
      { id: 1, name: "customer", description: "Customer role with basic shopping access" },
      { id: 2, name: "seller", description: "Seller role with product management access" },
      { id: 3, name: "admin", description: "Admin role with full system access" },
    ];
  }, [roles]);

  const usersList = useMemo(() => {
    try {
      if (Array.isArray(users)) {
        return users;
      } else if (users && typeof users === 'object') {
        return users.users || users.data || users.items || [];
      }
      return [];
    } catch (err) {
      console.error("Error parsing users:", err);
      return [];
    }
  }, [users]);

  // Group users by role
  const usersByRole = useMemo(() => {
    const grouped: Record<number, any[]> = {};
    rolesList.forEach((role: any) => {
      grouped[role.id] = usersList.filter((user: any) => 
        user.role_id === role.id || 
        (role.name === "customer" && (user.role_id === 1 || user.role?.toLowerCase() === "customer")) ||
        (role.name === "seller" && (user.role_id === 2 || user.role?.toLowerCase() === "seller")) ||
        (role.name === "admin" && (user.role_id === 3 || user.role?.toLowerCase() === "admin"))
      );
    });
    return grouped;
  }, [usersList, rolesList]);

  const handleChangeRole = (user: any) => {
    setSelectedUser(user);
    setShowRoleModal(true);
  };

  const handleRoleUpdated = () => {
    setShowRoleModal(false);
    setSelectedUser(null);
  };

  if (isLoadingRoles || isLoadingUsers) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Role & Access Management</h1>
          <p className="text-gray-600">Manage user roles and access permissions</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading roles and users...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Role & Access Management</h1>
        <p className="text-gray-600">Manage user roles and access permissions</p>
      </div>

      {/* Roles Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rolesList.map((role: any) => {
          const usersInRole = usersByRole[role.id] || [];
          return (
            <div key={role.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-full ${getRoleColor(role.name).split(' ')[0]}`}>
                    {getRoleIcon(role.name)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {getRoleLabel(role.name)}
                    </h3>
                    <p className="text-sm text-gray-500">{usersInRole.length} users</p>
                  </div>
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getRoleColor(role.name)}`}>
                  {getRoleLabel(role.name)}
                </span>
              </div>
              {role.description && (
                <p className="text-sm text-gray-600 mb-4">{role.description}</p>
              )}
              <div className="pt-4 border-t border-gray-200">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Total Users:</span>
                    <span className="font-semibold text-gray-900">{usersInRole.length}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Users by Role */}
      <div className="space-y-6">
        {rolesList.map((role: any) => {
          const usersInRole = usersByRole[role.id] || [];
          return (
            <div key={role.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${getRoleColor(role.name).split(' ')[0]}`}>
                      {getRoleIcon(role.name)}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {getRoleLabel(role.name)} Users
                      </h2>
                      <p className="text-sm text-gray-600">
                        {usersInRole.length} {usersInRole.length === 1 ? 'user' : 'users'} with {getRoleLabel(role.name)} role
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {usersInRole.length === 0 ? (
                <div className="p-8 text-center">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Users</h3>
                  <p className="text-gray-600">No users have been assigned the {getRoleLabel(role.name)} role yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          User ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          User Info
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Current Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {usersInRole.map((user: any, index: number) => (
                        <tr key={user.id || index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">#{user.id}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {user.name || "No Name"}
                            </div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              user.role_id === 3 ? "bg-purple-100 text-purple-800" :
                              user.role_id === 2 ? "bg-green-100 text-green-800" :
                              "bg-blue-100 text-blue-800"
                            }`}>
                              {user.role_id === 3 ? "Admin" :
                               user.role_id === 2 ? "Seller" :
                               user.role_id === 1 ? "Customer" : getRoleLabel(user.role || "")}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              user.is_active !== false
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }`}>
                              {user.is_active !== false ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => handleChangeRole(user)}
                              className={`inline-flex items-center gap-1 ${theme.text} hover:underline`}
                            >
                              <Edit className="w-4 h-4" />
                              Change Role
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Access Permissions Info */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Role Permissions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Customer</h3>
              </div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Browse and view products</li>
                <li>• Add to cart and checkout</li>
                <li>• Manage orders and addresses</li>
                <li>• View profile and settings</li>
              </ul>
            </div>

            <div className="border border-green-200 rounded-lg p-4 bg-green-50">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h3 className="font-semibold text-gray-900">Seller</h3>
              </div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• All Customer permissions</li>
                <li>• Manage products and inventory</li>
                <li>• View assigned orders</li>
                <li>• Update order item status</li>
              </ul>
            </div>

            <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-gray-900">Admin</h3>
              </div>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• All Seller permissions</li>
                <li>• Manage categories and orders</li>
                <li>• Verify payments</li>
                <li>• View reports and analytics</li>
                <li>• Manage user roles</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Change Role Modal */}
      {selectedUser && (
        <ChangeUserRoleModal
          isOpen={showRoleModal}
          onClose={() => {
            setShowRoleModal(false);
            setSelectedUser(null);
          }}
          user={selectedUser}
          onSuccess={handleRoleUpdated}
        />
      )}
    </div>
  );
}
