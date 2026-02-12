import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface Payment {
  id: number;
  order_id: number;
  amount: number;
  payment_method: string;
  payment_status_id: number;
  payment_status?: {
    id: number;
    name: string;
  };
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
  created_at?: string;
  updated_at?: string;
  order?: {
    id: number;
    user_id: number;
    total_amount: number;
    user?: {
      id: number;
      name?: string;
      email?: string;
    };
  };
}

export const useAdminPayments = () => {
  return useQuery({
    queryKey: ["admin-payments"],
    queryFn: async () => {
      try {
        // Try to get payments from orders or payments endpoint
        const res = await api.get("/payments").catch(async () => {
          // Fallback: get orders with payments
          const ordersRes = await api.get("/orders");
          const orders = Array.isArray(ordersRes.data) 
            ? ordersRes.data 
            : ordersRes.data?.orders || ordersRes.data?.data || [];
          
          // Extract payments from orders
          const payments: Payment[] = [];
          orders.forEach((order: any) => {
            if (order.payments && Array.isArray(order.payments)) {
              order.payments.forEach((payment: any) => {
                payments.push({
                  ...payment,
                  order_id: order.id,
                  order: {
                    id: order.id,
                    user_id: order.user_id,
                    total_amount: order.total_amount,
                    user: order.user,
                  },
                });
              });
            }
          });
          return payments;
        });
        
        // Handle different response structures
        if (Array.isArray(res)) {
          return res;
        }
        const resData = (res as any).data;
        if (Array.isArray(resData)) {
          return resData;
        } else if (resData?.payments || resData?.data) {
          return resData.payments || resData.data || [];
        }
        return [];
      } catch (error) {
        console.error("Error fetching admin payments:", error);
        return [];
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useVerifyPayment = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      paymentId, 
      razorpay_payment_id, 
      razorpay_order_id, 
      razorpay_signature 
    }: { 
      paymentId: number;
      razorpay_payment_id?: string;
      razorpay_order_id?: string;
      razorpay_signature?: string;
    }) => {
      const res = await api.put(`/payments/${paymentId}/verify`, {
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
      });
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-payments"] });
      qc.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });
};
