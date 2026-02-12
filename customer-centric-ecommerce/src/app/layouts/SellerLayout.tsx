import { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth/AuthContext";
import { Menu, X, Package, ShoppingBag, BarChart3, User, LogOut, Home } from "lucide-react";
import { getTheme } from "@/config/theme.config";

export default function SellerLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const theme = getTheme("seller");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { icon: Home, label: "Dashboard", path: "/seller/dashboard" },
    { icon: Package, label: "Product Management", path: "/seller/products" },
    { icon: ShoppingBag, label: "Inventory Management", path: "/seller/inventory" },
    { icon: BarChart3, label: "Assigned Order Items", path: "/seller/orders" },
    { icon: User, label: "Profile", path: "/seller/profile" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`flex min-h-screen ${theme.background}`}>
      {/* Left Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-20"} ${theme.sidebarBg} border-r ${theme.border} transition-all duration-300 fixed left-0 top-0 h-full z-40`}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {sidebarOpen && (
              <h2 className={`text-xl font-bold ${theme.text}`}>Seller Panel</h2>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md hover:bg-green-100"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                    active
                      ? `${theme.primary} text-white`
                      : "text-gray-700 hover:bg-green-100"
                  }`}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className={`flex items-center space-x-3 w-full px-4 py-3 rounded-md text-red-600 hover:bg-red-50 transition-colors ${
                !sidebarOpen ? "justify-center" : ""
              }`}
              title={!sidebarOpen ? "Logout" : undefined}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-20"}`}>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
