import { User } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";
import { getTheme } from "@/config/theme.config";
import { useSellerProfile } from "@/app/hooks/seller/useSellerProfile";
import EditSellerProfileModal from "@/app/components/seller/EditSellerProfileModal";
import { useState } from "react";
import { Edit } from "lucide-react";

export default function AdminProfilePage() {
  const { user } = useAuth();
  const theme = getTheme("admin");
  const { data: profile } = useSellerProfile();
  const [showEditModal, setShowEditModal] = useState(false);

  const displayData = {
    id: user?.id || profile?.id,
    email: user?.email || profile?.email,
    name: profile?.name || user?.name,
    role: user?.role || profile?.role,
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your admin account information</p>
        </div>
        <button
          onClick={() => setShowEditModal(true)}
          className={`flex items-center gap-2 ${theme.primary} text-white px-6 py-2.5 rounded-md ${theme.primaryHover} transition-colors font-medium`}
        >
          <Edit className="w-5 h-5" />
          Edit Profile
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Account Information</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4">
              <div className={`${theme.primaryLight} p-3 rounded-full`}>
                <User className={`w-6 h-6 ${theme.text}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">User ID</p>
                <p className="text-lg font-semibold text-gray-900">
                  {displayData.id ? `#${displayData.id}` : "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className={`${theme.primaryLight} p-3 rounded-full`}>
                <User className={`w-6 h-6 ${theme.text}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-lg font-semibold text-gray-900">
                  {displayData.email || "N/A"}
                </p>
              </div>
            </div>

            {displayData.name && (
              <div className="flex items-center gap-4">
                <div className={`${theme.primaryLight} p-3 rounded-full`}>
                  <User className={`w-6 h-6 ${theme.text}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.name}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className={`${theme.primaryLight} p-3 rounded-full`}>
                <User className={`w-6 h-6 ${theme.text}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Role</p>
                <p className="text-lg font-semibold text-gray-900 capitalize">
                  {displayData.role || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditSellerProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        profile={profile || {}}
      />
    </div>
  );
}
