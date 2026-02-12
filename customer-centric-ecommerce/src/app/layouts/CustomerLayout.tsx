import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth/AuthContext";
import { useCart } from "@/app/hooks/useCart";
import { ShoppingCart, Search, Menu, X, User, Package, MapPin, LogOut } from "lucide-react";
import { getTheme } from "@/config/theme.config";

export default function CustomerLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { data: cart } = useCart();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const theme = getTheme("customer");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const cartItemCount = cart?.CartItems?.length || cart?.cartItems?.length || cart?.items?.length || 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className={`min-h-screen ${theme.background}`}>
      {/* Top Navigation Header */}
      <header className={`bg-white border-b ${theme.border} sticky top-0 z-50 shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Main Nav */}
            <div className="flex items-center gap-8">
              <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap">
                E-Commerce
              </Link>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-2">
                <Link
                  to="/"
                  className="px-4 py-2.5 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="px-4 py-2.5 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                >
                  Products
                </Link>
                <Link
                  to="/products"
                  className="px-4 py-2.5 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                >
                  Categories
                </Link>
              </nav>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-md mx-6">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </form>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Cart Icon */}
              <Link
                to="/cart"
                className="relative p-2.5 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className={`absolute -top-1 -right-1 ${theme.primary} text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center`}>
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {user ? (
                /* Profile Dropdown */
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-blue-50 transition-all duration-200"
                  >
                    <User className="w-5 h-5 text-gray-700" />
                    <span className="hidden md:block text-sm font-medium text-gray-700">{user.id ? `User #${user.id}` : "User"}</span>
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                      <Link
                        to="/orders"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                      >
                        <Package className="w-4 h-4 mr-2" />
                        My Orders
                      </Link>
                      <Link
                        to="/customer/profile"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                        Address Management
                      </Link>
                      <Link
                        to="/customer/profile"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                      >
                        <User className="w-4 h-4 mr-2" />
                        Profile
                      </Link>
                      <hr className="my-1" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="px-4 py-2.5 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className={`text-sm ${theme.primary} text-white px-5 py-2.5 rounded-md ${theme.primaryHover} transition-all duration-200 font-medium shadow-sm whitespace-nowrap`}
                  >
                    Register
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden p-2 text-gray-700"
              >
                {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <nav className="flex flex-col gap-2">
                <Link
                  to="/"
                  className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all duration-200 font-medium"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all duration-200 font-medium"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Products
                </Link>
                <Link
                  to="/products"
                  className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all duration-200 font-medium"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Categories
                </Link>
                {user && (
                  <>
                    <Link
                      to="/orders"
                      className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all duration-200 font-medium"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      My Orders
                    </Link>
                    <Link
                      to="/customer/profile"
                      className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all duration-200 font-medium"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      Profile
                    </Link>
                  </>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
