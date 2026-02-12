import { Link } from "react-router-dom";
import { useProducts } from "@/app/hooks/useProducts";
import ProductCard from "@/app/components/product/ProductCard";
import { useAuth } from "@/lib/auth/AuthContext";
import { ShoppingCart } from "lucide-react";

export default function LandingPage() {
  const { data: products, isLoading } = useProducts();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-2xl font-bold text-black whitespace-nowrap">
                E-Commerce
              </Link>
              <nav className="hidden md:flex items-center gap-2">
                <Link
                  to="/"
                  className="px-4 py-2.5 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="px-4 py-2.5 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                >
                  Products
                </Link>
                {user && (
                  <Link
                    to="/orders"
                    className="px-4 py-2.5 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                  >
                    My Orders
                  </Link>
                )}
              </nav>
            </div>
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Link
                    to="/cart"
                    className="relative p-2 text-gray-700 hover:text-black transition-colors"
                  >
                    <ShoppingCart className="w-6 h-6" />
                  </Link>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">
                      {user.id ? `User #${user.id}` : "User"}
                    </span>
                    <button
                      onClick={logout}
                      className="text-sm text-gray-700 hover:text-black transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="px-4 py-2.5 text-sm text-gray-700 hover:text-black hover:bg-gray-50 rounded-md transition-all duration-200 font-medium whitespace-nowrap"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-sm bg-black text-white px-5 py-2.5 rounded-md hover:bg-gray-800 transition-all duration-200 font-medium shadow-sm whitespace-nowrap"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Welcome to Our Store
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover amazing products at great prices
            </p>
            <Link
              to="/products"
              className="inline-block bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Featured Products
          </h2>
          <p className="text-gray-600">Browse our collection of amazing products</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-lg overflow-hidden bg-white animate-pulse"
              >
                <div className="aspect-square bg-gray-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-10 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products available at the moment.</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 E-Commerce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
