import { useState } from "react";
import { useForm } from "react-hook-form";
import { MapPin, Plus, Edit, Trash2, X } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useAddresses } from "@/app/hooks/address/useAddresses";
import { useCreateAddress } from "@/app/hooks/address/useCreateAddress";
import { useUpdateAddress } from "@/app/hooks/address/useUpdateAddress";
import { useDeleteAddress } from "@/app/hooks/address/useDeleteAddress";

interface AddressFormData {
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default?: boolean;
}

export default function AddressManagement() {
  const theme = getTheme("seller");
  const { data: addresses, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const deleteAddress = useDeleteAddress();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const {
    register: registerAdd,
    handleSubmit: handleSubmitAdd,
    reset: resetAdd,
    formState: { errors: errorsAdd },
  } = useForm<AddressFormData>();

  const {
    register: registerEdit,
    handleSubmit: handleSubmitEdit,
    reset: resetEdit,
    formState: { errors: errorsEdit },
  } = useForm<AddressFormData>();

  const addressesList = Array.isArray(addresses) ? addresses : addresses?.data || addresses?.addresses || [];

  const handleAdd = async (data: AddressFormData) => {
    try {
      await createAddress.mutateAsync(data);
      resetAdd();
      setShowAddForm(false);
    } catch (error) {
      console.error("Error adding address:", error);
    }
  };

  const handleEdit = async (data: AddressFormData) => {
    if (!editingId) return;
    try {
      await updateAddress.mutateAsync({ id: editingId, data });
      resetEdit();
      setEditingId(null);
    } catch (error) {
      console.error("Error updating address:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      try {
        await deleteAddress.mutateAsync(id);
      } catch (error) {
        console.error("Error deleting address:", error);
      }
    }
  };

  const startEdit = (address: any) => {
    setEditingId(address.id);
    resetEdit({
      address_line1: address.address_line1 || "",
      address_line2: address.address_line2 || "",
      city: address.city || "",
      state: address.state || "",
      postal_code: address.postal_code || "",
      country: address.country || "",
      is_default: address.is_default || false,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    resetEdit();
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading addresses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Address Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage your delivery addresses</p>
        </div>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className={`flex items-center gap-2 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium text-sm`}
          >
            <Plus className="w-4 h-4" />
            Add Address
          </button>
        )}
      </div>

      <div className="p-6 space-y-4">
        {/* Add Address Form */}
        {showAddForm && (
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Add New Address</h3>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  resetAdd();
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitAdd(handleAdd)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  {...registerAdd("address_line1", { required: "Address line 1 is required" })}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Street address, P.O. box"
                />
                {errorsAdd.address_line1 && (
                  <p className="text-red-500 text-sm mt-1">{errorsAdd.address_line1.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address Line 2
                </label>
                <input
                  type="text"
                  {...registerAdd("address_line2")}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Apartment, suite, unit, building, floor, etc."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    {...registerAdd("city", { required: "City is required" })}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="City"
                  />
                  {errorsAdd.city && (
                    <p className="text-red-500 text-sm mt-1">{errorsAdd.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    {...registerAdd("state", { required: "State is required" })}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="State"
                  />
                  {errorsAdd.state && (
                    <p className="text-red-500 text-sm mt-1">{errorsAdd.state.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    {...registerAdd("postal_code", { required: "Postal code is required" })}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Postal code"
                  />
                  {errorsAdd.postal_code && (
                    <p className="text-red-500 text-sm mt-1">{errorsAdd.postal_code.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    {...registerAdd("country", { required: "Country is required" })}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Country"
                  />
                  {errorsAdd.country && (
                    <p className="text-red-500 text-sm mt-1">{errorsAdd.country.message}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  {...registerAdd("is_default")}
                  className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <label className="text-sm text-gray-700">Set as default address</label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    resetAdd();
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-white hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createAddress.isPending}
                  className={`flex-1 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {createAddress.isPending ? "Adding..." : "Add Address"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Addresses List */}
        {addressesList.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Addresses Yet</h3>
            <p className="text-gray-600 mb-4">Add your first address to get started</p>
            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className={`${theme.primary} text-white px-6 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium`}
              >
                Add Your First Address
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {addressesList.map((address: any) => (
              <div
                key={address.id}
                className={`border rounded-lg p-4 ${
                  address.is_default ? "border-green-500 bg-green-50" : "border-gray-200"
                }`}
              >
                {editingId === address.id ? (
                  <form onSubmit={handleSubmitEdit(handleEdit)} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address Line 1 *
                      </label>
                      <input
                        type="text"
                        {...registerEdit("address_line1", { required: "Address line 1 is required" })}
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                      {errorsEdit.address_line1 && (
                        <p className="text-red-500 text-sm mt-1">{errorsEdit.address_line1.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        {...registerEdit("address_line2")}
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                        <input
                          type="text"
                          {...registerEdit("city", { required: "City is required" })}
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        {errorsEdit.city && (
                          <p className="text-red-500 text-sm mt-1">{errorsEdit.city.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                        <input
                          type="text"
                          {...registerEdit("state", { required: "State is required" })}
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        {errorsEdit.state && (
                          <p className="text-red-500 text-sm mt-1">{errorsEdit.state.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code *</label>
                        <input
                          type="text"
                          {...registerEdit("postal_code", { required: "Postal code is required" })}
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        {errorsEdit.postal_code && (
                          <p className="text-red-500 text-sm mt-1">{errorsEdit.postal_code.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                        <input
                          type="text"
                          {...registerEdit("country", { required: "Country is required" })}
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        {errorsEdit.country && (
                          <p className="text-red-500 text-sm mt-1">{errorsEdit.country.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        {...registerEdit("is_default")}
                        className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                      />
                      <label className="text-sm text-gray-700">Set as default address</label>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-white hover:bg-gray-50 transition-colors font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={updateAddress.isPending}
                        className={`flex-1 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {updateAddress.isPending ? "Updating..." : "Save Changes"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className={`w-5 h-5 ${address.is_default ? theme.text : "text-gray-400"}`} />
                          {address.is_default && (
                            <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-gray-900">{address.address_line1}</p>
                        {address.address_line2 && (
                          <p className="text-gray-600">{address.address_line2}</p>
                        )}
                        <p className="text-gray-600">
                          {address.city}, {address.state} {address.postal_code}
                        </p>
                        <p className="text-gray-600">{address.country}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(address)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                          title="Edit address"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(address.id)}
                          disabled={deleteAddress.isPending}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Delete address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
