import { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth/AuthContext";
import { Menu, X, Home, FolderTree, ShoppingBag, FileText, BarChart3, Shield, Settings, User, LogOut } from "lucide-react";
import { getTheme } from "@/config/theme.config";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const theme = getTheme("admin");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  const managementMenu = [
    // { icon: Package, label: "Product Management", path: "/admin/products" }, // Hidden
    { icon: FolderTree, label: "Category Management", path: "/admin/categories" },
    // { icon: Users, label: "User Management", path: "/admin/users" }, // Hidden
    // { icon: Users, label: "Seller Management", path: "/admin/sellers" }, // Hidden
    { icon: ShoppingBag, label: "Order Management", path: "/admin/orders" },
    { icon: FileText, label: "Payment Verification", path: "/admin/payments" },
  ];

  const reportsMenu = [
    { icon: FileText, label: "Reports", path: "/admin/reports" },
    { icon: BarChart3, label: "Analytics", path: "/admin/analytics" },
  ];

  const accessMenu = [
    { icon: Shield, label: "Role & Access Management", path: "/admin/roles" },
  ];

  const settingsMenu = [
    { icon: User, label: "Profile", path: "/admin/profile" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
  ];

  return (
    <div className={`flex min-h-screen ${theme.background}`}>
      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'pr-64' : 'pr-20'}`}>
        <div className="p-8">
          <Outlet />
        </div>
      </main>

      {/* Right Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-20"} ${theme.sidebarBg} border-l ${theme.border} transition-all duration-300 fixed right-0 top-0 h-full z-40`}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md hover:bg-purple-100"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            {sidebarOpen && (
              <h2 className={`text-xl font-bold ${theme.text}`}>Admin Panel</h2>
            )}
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
            {/* Dashboard */}
            <div>
              <Link
                to="/admin/dashboard"
                className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                  isActive("/admin/dashboard")
                    ? `${theme.primary} text-white`
                    : "text-gray-700 hover:bg-purple-100"
                }`}
                title={!sidebarOpen ? "Dashboard" : undefined}
              >
                <Home className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">Dashboard</span>}
              </Link>
            </div>

            {/* Management Section */}
            {sidebarOpen && (
              <div>
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Management
                </h3>
                <div className="space-y-1">
                  {managementMenu.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${
                          active
                            ? `${theme.primary} text-white`
                            : "text-gray-700 hover:bg-purple-100"
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reports & Analytics Section */}
            {sidebarOpen && (
              <div>
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Reports & Analytics
                </h3>
                <div className="space-y-1">
                  {reportsMenu.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${
                          active
                            ? `${theme.primary} text-white`
                            : "text-gray-700 hover:bg-purple-100"
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Access Control Section */}
            {sidebarOpen && (
              <div>
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Access Control
                </h3>
                <div className="space-y-1">
                  {accessMenu.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${
                          active
                            ? `${theme.primary} text-white`
                            : "text-gray-700 hover:bg-purple-100"
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Settings Section */}
            {sidebarOpen && (
              <div>
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Settings
                </h3>
                <div className="space-y-1">
                  {settingsMenu.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-2 rounded-md transition-colors ${
                          active
                            ? `${theme.primary} text-white`
                            : "text-gray-700 hover:bg-purple-100"
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Collapsed Menu Items */}
            {!sidebarOpen && (
              <div className="space-y-2">
                {[...managementMenu.slice(0, 3), ...reportsMenu, ...accessMenu, ...settingsMenu].map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center justify-center p-3 rounded-md transition-colors ${
                        active
                          ? `${theme.primary} text-white`
                          : "text-gray-700 hover:bg-purple-100"
                      }`}
                      title={item.label}
                    >
                      <Icon className="w-5 h-5" />
                    </Link>
                  );
                })}
              </div>
            )}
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
    </div>
  );
}
