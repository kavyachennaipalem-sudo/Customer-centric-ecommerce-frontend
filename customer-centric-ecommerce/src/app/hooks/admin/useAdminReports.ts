import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface OrdersReport {
  totalOrders: number;
  totalRevenue: number;
  orders: any[];
}

export interface SalesAnalytics {
  totalSales: number;
  totalRevenue: number;
  period: string;
  data: any[];
}

export interface TopProduct {
  product_id: number;
  product_name: string;
  total_quantity: number;
  total_revenue: number;
}

export const useOrdersReport = () => {
  return useQuery({
    queryKey: ["admin-orders-report"],
    queryFn: async () => {
      try {
        const res = await api.get("/reports/orders");
        return res.data || { totalOrders: 0, totalRevenue: 0, orders: [] };
      } catch (error) {
        console.error("Error fetching orders report:", error);
        return { totalOrders: 0, totalRevenue: 0, orders: [] };
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useSalesAnalytics = () => {
  return useQuery({
    queryKey: ["admin-sales-analytics"],
    queryFn: async () => {
      try {
        const res = await api.get("/reports/analytics/sales");
        return res.data || { totalSales: 0, totalRevenue: 0, data: [] };
      } catch (error) {
        console.error("Error fetching sales analytics:", error);
        return { totalSales: 0, totalRevenue: 0, data: [] };
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const useTopProducts = () => {
  return useQuery({
    queryKey: ["admin-top-products"],
    queryFn: async () => {
      try {
        const res = await api.get("/reports/analytics/top-products");
        return Array.isArray(res.data) ? res.data : res.data?.products || res.data?.data || [];
      } catch (error) {
        console.error("Error fetching top products:", error);
        return [];
      }
    },
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

export const downloadReportPDF = async () => {
  try {
    const response = await api.get("/reports/export/pdf", {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "orders_report.pdf");
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    console.error("Error downloading PDF report:", error);
    throw error;
  }
};

export const downloadReportExcel = async () => {
  try {
    const response = await api.get("/reports/export/excel", {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "orders_report.xlsx");
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    console.error("Error downloading Excel report:", error);
    throw error;
  }
};
