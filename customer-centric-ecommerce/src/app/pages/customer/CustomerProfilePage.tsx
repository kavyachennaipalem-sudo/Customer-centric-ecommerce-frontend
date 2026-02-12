import { useState } from "react";
import { User, Edit } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useAuth } from "@/lib/auth/AuthContext";
import { useSellerProfile } from "@/app/hooks/seller/useSellerProfile";
import AddressManagement from "@/app/components/customer/AddressManagement";
import EditCustomerProfileModal from "@/app/components/customer/EditCustomerProfileModal";

export default function CustomerProfilePage() {
  const theme = getTheme("customer");
  const { user } = useAuth();
  const { data: profile, isLoading } = useSellerProfile();
  const [showEditModal, setShowEditModal] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  const displayData = {
    name: user?.name || profile?.full_name || profile?.name || "N/A",
    email: user?.email || profile?.email || "N/A",
    phone: profile?.phone || profile?.phone_number || "N/A",
    role: user?.role || profile?.role || "Customer",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
        <p className="text-gray-600">Manage your profile and delivery addresses</p>
      </div>

      {/* Profile Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`${theme.primaryLight} p-3 rounded-full`}>
              <User className={`w-6 h-6 ${theme.text}`} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
              <p className="text-sm text-gray-600">Your account details</p>
            </div>
          </div>
          <button
            onClick={() => setShowEditModal(true)}
            className={`flex items-center gap-2 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium text-sm`}
          >
            <Edit className="w-4 h-4" />
            Edit Profile
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Full Name</p>
              <p className="font-medium text-gray-900">{displayData.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Email</p>
              <p className="font-medium text-gray-900">{displayData.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Phone</p>
              <p className="font-medium text-gray-900">{displayData.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Role</p>
              <p className="font-medium text-gray-900">{displayData.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Address Management */}
      <div>
        <AddressManagement />
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <EditCustomerProfileModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          profile={profile}
        />
      )}
    </div>
  );
}
