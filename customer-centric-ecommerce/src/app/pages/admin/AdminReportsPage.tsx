import { useState } from "react";
import { FileText, Download, DollarSign, ShoppingBag } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useOrdersReport, downloadReportPDF, downloadReportExcel } from "@/app/hooks/admin/useAdminReports";

export default function AdminReportsPage() {
  const theme = getTheme("admin");
  const [isDownloadingPDF, setIsDownloadingPDF] = useState(false);
  const [isDownloadingExcel, setIsDownloadingExcel] = useState(false);
  const { data: report, isLoading, isError } = useOrdersReport();

  const handleDownloadPDF = async () => {
    try {
      setIsDownloadingPDF(true);
      await downloadReportPDF();
    } catch (error) {
      alert("Failed to download PDF report. Please try again.");
    } finally {
      setIsDownloadingPDF(false);
    }
  };

  const handleDownloadExcel = async () => {
    try {
      setIsDownloadingExcel(true);
      await downloadReportExcel();
    } catch (error) {
      alert("Failed to download Excel report. Please try again.");
    } finally {
      setIsDownloadingExcel(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">View and generate reports</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading reports...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">View and generate reports</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <p className="text-red-600">Error loading reports. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  const reportData = report || { totalOrders: 0, totalRevenue: 0, orders: [] };
  const orders = Array.isArray(reportData.orders) ? reportData.orders : [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">View and generate reports</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleDownloadPDF}
            disabled={isDownloadingPDF || isDownloadingExcel}
            className={`flex items-center gap-2 border border-gray-300 text-white px-4 py-2 rounded-md hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Download className="w-4 h-4" />
            {isDownloadingPDF ? "Downloading..." : "Download PDF"}
          </button>
          <button
            onClick={handleDownloadExcel}
            disabled={isDownloadingPDF || isDownloadingExcel}
            className={`flex items-center gap-2 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Download className="w-4 h-4" />
            {isDownloadingExcel ? "Downloading..." : "Download Excel"}
          </button>
        </div>
      </div>

      {/* Report Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{reportData.totalOrders || 0}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-full">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                ₹{typeof reportData.totalRevenue === 'number' 
                  ? reportData.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                  : '0.00'}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Orders Report Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Orders Report</h2>
        </div>
        {orders.length === 0 ? (
          <div className="p-8 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Orders Data</h3>
            <p className="text-gray-600">There are no orders in the report yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.slice(0, 50).map((order: any) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {order.user?.name || order.user?.email || `User #${order.user_id}`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        ₹{typeof order.total_amount === 'number' 
                          ? order.total_amount.toFixed(2) 
                          : typeof order.total_amount === 'string' 
                          ? parseFloat(order.total_amount || '0').toFixed(2)
                          : '0.00'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        order.order_status_id === 4 ? "bg-green-100 text-green-800" :
                        order.order_status_id === 5 ? "bg-red-100 text-red-800" :
                        "bg-yellow-100 text-yellow-800"
                      }`}>
                        {order.order_status_id === 1 ? "Pending" :
                         order.order_status_id === 2 ? "Confirmed" :
                         order.order_status_id === 3 ? "Shipped" :
                         order.order_status_id === 4 ? "Delivered" :
                         order.order_status_id === 5 ? "Cancelled" : `Status ${order.order_status_id}`}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {order.created_at 
                          ? new Date(order.created_at).toLocaleDateString()
                          : "N/A"}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {orders.length > 50 && (
              <div className="p-4 text-center text-sm text-gray-600 border-t border-gray-200">
                Showing first 50 orders. Download full report for complete data.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
