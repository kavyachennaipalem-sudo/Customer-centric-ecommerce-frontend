import { useState } from "react";
import { User, Mail, Phone, MapPin, Building2, Edit } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthContext";
import { getTheme } from "@/config/theme.config";
import { useSellerProfile } from "@/app/hooks/seller/useSellerProfile";
import EditSellerProfileModal from "@/app/components/seller/EditSellerProfileModal";
import AddressManagement from "@/app/components/seller/AddressManagement";

export default function SellerProfilePage() {
  const { user } = useAuth();
  const theme = getTheme("seller");
  const { data: profile, isLoading } = useSellerProfile();
  const [showEditModal, setShowEditModal] = useState(false);

  // Merge user data with profile data
  const displayData = {
    id: user?.id || profile?.id,
    email: user?.email || profile?.email,
    name: profile?.name || user?.name,
    phone: profile?.phone,
    role: user?.role || profile?.role,
    address: profile?.address,
    city: profile?.city,
    state: profile?.state,
    zip_code: profile?.zip_code,
    country: profile?.country,
    business_name: profile?.business_name,
    business_address: profile?.business_address,
    gst_number: profile?.gst_number,
    pan_number: profile?.pan_number,
    bank_account_number: profile?.bank_account_number,
    ifsc_code: profile?.ifsc_code,
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your seller account information</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your seller account information</p>
        </div>
        <button
          onClick={() => setShowEditModal(true)}
          className={`flex items-center gap-2 ${theme.primary} text-white px-6 py-2.5 rounded-md ${theme.primaryHover} transition-colors font-medium`}
        >
          <Edit className="w-5 h-5" />
          Edit Profile
        </button>
      </div>

      {/* Account Information */}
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
                <Mail className={`w-6 h-6 ${theme.text}`} />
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

            {displayData.phone && (
              <div className="flex items-center gap-4">
                <div className={`${theme.primaryLight} p-3 rounded-full`}>
                  <Phone className={`w-6 h-6 ${theme.text}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.phone}</p>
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

      {/* Address Information */}
      {(displayData.address || displayData.city || displayData.state || displayData.zip_code || displayData.country) && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Address Information</h2>
          </div>
          <div className="p-6 space-y-4">
            {displayData.address && (
              <div className="flex items-start gap-4">
                <MapPin className={`w-6 h-6 ${theme.text} mt-1`} />
                <div>
                  <p className="text-sm text-gray-600">Address</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.address}</p>
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {displayData.city && (
                <div>
                  <p className="text-sm text-gray-600">City</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.city}</p>
                </div>
              )}
              {displayData.state && (
                <div>
                  <p className="text-sm text-gray-600">State</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.state}</p>
                </div>
              )}
              {displayData.zip_code && (
                <div>
                  <p className="text-sm text-gray-600">Zip Code</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.zip_code}</p>
                </div>
              )}
            </div>
            {displayData.country && (
              <div>
                <p className="text-sm text-gray-600">Country</p>
                <p className="text-lg font-semibold text-gray-900">{displayData.country}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Business Information */}
      {(displayData.business_name || displayData.business_address || displayData.gst_number || displayData.pan_number) && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Business Information</h2>
          </div>
          <div className="p-6 space-y-4">
            {displayData.business_name && (
              <div className="flex items-center gap-4">
                <Building2 className={`w-6 h-6 ${theme.text}`} />
                <div>
                  <p className="text-sm text-gray-600">Business Name</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.business_name}</p>
                </div>
              </div>
            )}
            {displayData.business_address && (
              <div>
                <p className="text-sm text-gray-600">Business Address</p>
                <p className="text-lg font-semibold text-gray-900">{displayData.business_address}</p>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayData.gst_number && (
                <div>
                  <p className="text-sm text-gray-600">GST Number</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.gst_number}</p>
                </div>
              )}
              {displayData.pan_number && (
                <div>
                  <p className="text-sm text-gray-600">PAN Number</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.pan_number}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bank Information */}
      {(displayData.bank_account_number || displayData.ifsc_code) && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Bank Information</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayData.bank_account_number && (
                <div>
                  <p className="text-sm text-gray-600">Account Number</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {displayData.bank_account_number.replace(/\d(?=\d{4})/g, "*")}
                  </p>
                </div>
              )}
              {displayData.ifsc_code && (
                <div>
                  <p className="text-sm text-gray-600">IFSC Code</p>
                  <p className="text-lg font-semibold text-gray-900">{displayData.ifsc_code}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Address Management */}
      <AddressManagement />

      {/* Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Settings</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive email updates about orders and inventory</p>
            </div>
            <input type="checkbox" className="w-5 h-5" defaultChecked />
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Low Stock Alerts</p>
              <p className="text-sm text-gray-600">Get notified when products are running low</p>
            </div>
            <input type="checkbox" className="w-5 h-5" defaultChecked />
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditSellerProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        profile={profile || {}}
      />
    </div>
  );
}
