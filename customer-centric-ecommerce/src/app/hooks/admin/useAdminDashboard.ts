import { useMemo } from "react";
import { useAdminUsers } from "./useAdminUsers";
import { useOrders } from "@/features/admin/orders/useOrders";
import { useAdminPayments } from "./useAdminPayments";

export interface DashboardStats {
  totalUsers: number;
  totalSellers: number;
  totalOrders: number;
  totalRevenue: number;
  pendingPayments: number;
}

export const useAdminDashboardStats = () => {
  const { data: users, isLoading: isLoadingUsers } = useAdminUsers();
  const { data: orders, isLoading: isLoadingOrders } = useOrders();
  const { data: payments, isLoading: isLoadingPayments } = useAdminPayments();

  const stats = useMemo(() => {
    // Calculate stats from fetched data
    const usersList = Array.isArray(users) ? users : users?.users || users?.data || [];
    const ordersList = Array.isArray(orders) ? orders : (orders as any)?.orders || (orders as any)?.data || [];
    const paymentsList = Array.isArray(payments) ? payments : payments?.payments || payments?.data || [];

    // Count users by role
    const totalUsers = usersList.length;
    const totalSellers = usersList.filter((user: any) => 
      user.role_id === 2 || user.role?.toLowerCase() === "seller"
    ).length;

    // Calculate revenue from orders
    const totalRevenue = ordersList.reduce((sum: number, order: any) => {
      const amount = typeof order.total_amount === 'number' 
        ? order.total_amount 
        : typeof order.total_amount === 'string' 
        ? parseFloat(order.total_amount || '0')
        : 0;
      return sum + amount;
    }, 0);

    // Count pending payments
    const pendingPayments = paymentsList.filter((payment: any) => 
      payment.payment_status_id === 1 || payment.payment_status_id === 4
    ).length;

    return {
      totalUsers,
      totalSellers,
      totalOrders: ordersList.length,
      totalRevenue,
      pendingPayments,
    };
  }, [users, orders, payments]);

  return {
    data: stats,
    isLoading: isLoadingUsers || isLoadingOrders || isLoadingPayments,
  };
};

export const useRecentActivities = () => {
  const { data: orders, isLoading: isLoadingOrders } = useOrders();
  const { data: payments, isLoading: isLoadingPayments } = useAdminPayments();

  const activities = useMemo(() => {
    const ordersList = Array.isArray(orders) ? orders : (orders as any)?.orders || (orders as any)?.data || [];
    const paymentsList = Array.isArray(payments) ? payments : (payments as any)?.payments || (payments as any)?.data || [];

    const activitiesList: Array<{
      id: number;
      type: string;
      message: string;
      time: string;
      timestamp: number;
    }> = [];

    // Add recent orders
    ordersList
      .sort((a: any, b: any) => {
        const dateA = new Date(a.created_at || 0).getTime();
        const dateB = new Date(b.created_at || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 5)
      .forEach((order: any) => {
        if (order.created_at) {
          const date = new Date(order.created_at);
          const timeAgo = getTimeAgo(date);
          activitiesList.push({
            id: order.id,
            type: "order",
            message: `New order #${order.id} placed`,
            time: timeAgo,
            timestamp: date.getTime(),
          });
        }
      });

    // Add recent payment verifications
    paymentsList
      .filter((p: any) => p.payment_status_id === 2)
      .sort((a: any, b: any) => {
        const dateA = new Date(a.updated_at || a.created_at || 0).getTime();
        const dateB = new Date(b.updated_at || b.created_at || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 3)
      .forEach((payment: any) => {
        const date = new Date(payment.updated_at || payment.created_at);
        if (!isNaN(date.getTime())) {
          const timeAgo = getTimeAgo(date);
          activitiesList.push({
            id: payment.id,
            type: "payment",
            message: `Payment verified for order #${payment.order_id}`,
            time: timeAgo,
            timestamp: date.getTime(),
          });
        }
      });

    // Sort all activities by timestamp and return top 5
    return activitiesList
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);
  }, [orders, payments]);

  return {
    data: activities,
    isLoading: isLoadingOrders || isLoadingPayments,
  };
};

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? 'minute' : 'minutes'} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
}
