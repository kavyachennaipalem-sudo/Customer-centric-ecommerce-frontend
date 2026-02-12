import { Users } from "lucide-react";

export default function AdminSellersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Management</h1>
        <p className="text-gray-600">Manage all sellers in the system</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Seller Management</h2>
          <p className="text-gray-600">Seller management functionality will be implemented here.</p>
        </div>
      </div>
    </div>
  );
}
