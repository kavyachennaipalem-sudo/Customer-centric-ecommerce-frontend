export type Role = "customer" | "seller" | "admin";

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  primaryLight: string;
  accent: string;
  background: string;
  sidebarBg: string;
  text: string;
  border: string;
}

export const themeConfig: Record<Role, ThemeConfig> = {
  customer: {
    primary: "bg-black",
    primaryHover: "hover:bg-gray-800",
    primaryLight: "bg-blue-50",
    accent: "bg-gray-100",
    background: "bg-gray-50",
    sidebarBg: "bg-white",
    text: "text-blue-600",
    border: "border-blue-200",
  },
  seller: {
    primary: "bg-black",
    primaryHover: "hover:bg-gray-800",
    primaryLight: "bg-green-50",
    accent: "bg-green-100",
    background: "bg-gray-50",
    sidebarBg: "bg-green-50",
    text: "text-green-600",
    border: "border-green-200",
  },
  admin: {
    primary: "bg-black",
    primaryHover: "hover:bg-gray-800",
    primaryLight: "bg-purple-50",
    accent: "bg-gray-100",
    background: "bg-gray-50",
    sidebarBg: "bg-purple-50",
    text: "text-purple-600",
    border: "border-purple-200",
  },
};

export const getTheme = (role: Role): ThemeConfig => {
  return themeConfig[role] || themeConfig.customer;
};
