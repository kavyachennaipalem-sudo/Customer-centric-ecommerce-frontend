export type MenuItem = {
  label: string
  path: string
}

export const MENU_CONFIG: Record<string, MenuItem[]> = {
  ADMIN: [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Products", path: "/admin/products" },
    { label: "Categories", path: "/admin/categories" },
    { label: "Users", path: "/admin/users" },
    { label: "Orders", path: "/admin/orders" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Settings", path: "/admin/settings" }
  ],

  SELLER: [
    { label: "Dashboard", path: "/seller/dashboard" },
    { label: "My Products", path: "/seller/products" },
    { label: "Assigned Orders", path: "/seller/orders" },
    { label: "Profile", path: "/seller/profile" }
  ],

  CUSTOMER: [
    { label: "Home", path: "/" },
    { label: "My Orders", path: "/orders" },
    { label: "Profile", path: "/profile" }
  ]
}
