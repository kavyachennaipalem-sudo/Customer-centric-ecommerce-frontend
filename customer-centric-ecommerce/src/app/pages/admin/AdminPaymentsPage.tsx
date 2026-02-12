import { useState, useMemo } from "react";
import { FileText, CheckCircle, XCircle, Search, DollarSign, CreditCard, Clock } from "lucide-react";
import { getTheme } from "@/config/theme.config";
import { useAdminPayments, useVerifyPayment } from "@/app/hooks/admin/useAdminPayments";

const getPaymentStatusLabel = (statusId: number): string => {
  const statusMap: Record<number, string> = {
    1: "Created",
    2: "Success",
    3: "Failed",
    4: "Pending",
  };
  return statusMap[statusId] || `Status ${statusId}`;
};

const getPaymentStatusColor = (statusId: number): string => {
  const colorMap: Record<number, string> = {
    1: "bg-blue-100 text-blue-800",
    2: "bg-green-100 text-green-800",
    3: "bg-red-100 text-red-800",
    4: "bg-yellow-100 text-yellow-800",
  };
  return colorMap[statusId] || "bg-gray-100 text-gray-800";
};

const getPaymentMethodIcon = (method: string) => {
  if (method?.toLowerCase() === "cod") {
    return <DollarSign className="w-4 h-4" />;
  }
  return <CreditCard className="w-4 h-4" />;
};

export default function AdminPaymentsPage() {
  const theme = getTheme("admin");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "verified" | "failed">("all");
  const { data: payments, isLoading, isError } = useAdminPayments();
  const verifyPayment = useVerifyPayment();

  // Safely extract payments list
  const paymentsList = useMemo(() => {
    try {
      if (Array.isArray(payments)) {
        return payments;
      } else if (payments && typeof payments === 'object') {
        return payments.payments || payments.data || payments.items || [];
      }
      return [];
    } catch (err) {
      console.error("Error parsing payments:", err);
      return [];
    }
  }, [payments]);

  // Filter payments
  const filteredPayments = useMemo(() => {
    return paymentsList.filter((payment: any) => {
      const matchesSearch = !searchTerm || 
        payment.order_id?.toString().includes(searchTerm) ||
        payment.razorpay_payment_id?.includes(searchTerm) ||
        payment.order?.user?.email?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filterStatus === "all" ||
        (filterStatus === "pending" && (payment.payment_status_id === 1 || payment.payment_status_id === 4)) ||
        (filterStatus === "verified" && payment.payment_status_id === 2) ||
        (filterStatus === "failed" && payment.payment_status_id === 3);

      return matchesSearch && matchesStatus;
    });
  }, [paymentsList, searchTerm, filterStatus]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = paymentsList.length;
    const pending = paymentsList.filter((p: any) => p.payment_status_id === 1 || p.payment_status_id === 4).length;
    const verified = paymentsList.filter((p: any) => p.payment_status_id === 2).length;
    const failed = paymentsList.filter((p: any) => p.payment_status_id === 3).length;
    return { total, pending, verified, failed };
  }, [paymentsList]);

  const handleVerify = (paymentId: number) => {
    if (window.confirm("Are you sure you want to verify this payment?")) {
      verifyPayment.mutate({
        paymentId,
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Verification</h1>
          <p className="text-gray-600">Verify and manage payments</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading payments...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Verification</h1>
          <p className="text-gray-600">Verify and manage payments</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <p className="text-red-600">Error loading payments. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Verification</h1>
        <p className="text-gray-600">Verify and manage payments</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Payments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-full">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-full">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Verified</p>
              <p className="text-2xl font-bold text-green-600">{stats.verified}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Failed</p>
              <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
            </div>
            <div className="bg-red-50 p-3 rounded-full">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order ID, payment ID, or user email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as "all" | "pending" | "verified" | "failed")}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      {filteredPayments.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {paymentsList.length === 0 ? "No Payments Found" : "No Payments Match Your Search"}
            </h2>
            <p className="text-gray-600">
              {paymentsList.length === 0 
                ? "There are no payments in the system yet." 
                : "Try adjusting your search or filter criteria."}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Payment ID
                  </th>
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
                    Payment Method
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Payment ID (Razorpay)
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPayments.map((payment: any, index: number) => (
                  <tr key={payment.id || index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">#{payment.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">#{payment.order_id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {payment.order?.user?.name || payment.order?.user?.email || `User #${payment.order?.user_id}`}
                      </div>
                      {payment.order?.user?.email && (
                        <div className="text-sm text-gray-500">{payment.order.user.email}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        ₹{typeof payment.amount === 'number' 
                          ? payment.amount.toFixed(2) 
                          : typeof payment.amount === 'string' 
                          ? parseFloat(payment.amount || '0').toFixed(2)
                          : '0.00'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-sm text-gray-900">
                        {getPaymentMethodIcon(payment.payment_method)}
                        <span className="capitalize">{payment.payment_method || "N/A"}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPaymentStatusColor(payment.payment_status_id)}`}>
                        {getPaymentStatusLabel(payment.payment_status_id)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500 font-mono">
                        {payment.razorpay_payment_id || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {(payment.payment_status_id === 1 || payment.payment_status_id === 4) && (
                        <button
                          onClick={() => handleVerify(payment.id)}
                          disabled={verifyPayment.isPending}
                          className={`inline-flex items-center gap-1 ${theme.primary} text-white px-4 py-2 rounded-md ${theme.primaryHover} transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm`}
                        >
                          {verifyPayment.isPending ? (
                            <>
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                              Verifying...
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              Verify
                            </>
                          )}
                        </button>
                      )}
                      {payment.payment_status_id === 2 && (
                        <span className="text-green-600 text-sm">Verified</span>
                      )}
                      {payment.payment_status_id === 3 && (
                        <span className="text-red-600 text-sm">Failed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
