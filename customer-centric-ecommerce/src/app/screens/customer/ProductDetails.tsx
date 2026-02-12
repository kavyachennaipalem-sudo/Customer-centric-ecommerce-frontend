import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "@/app/hooks/useProduct";
import { useAddToCart } from "@/app/hooks/useCart";
import { useAuth } from "@/lib/auth/AuthContext";
import AuthModal from "@/app/components/auth/AuthModal";
import { ShoppingCart } from "lucide-react";

export default function ProductDetails() {
  const { id } = useParams();
  const { data } = useProduct(id!);
  const addToCart = useAddToCart();
  const { user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (!data) return <div className="text-center py-8">Loading...</div>;

  const handleAddToCart = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    addToCart.mutate({ product_id: data.id, quantity: 1 });
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-8">
                <Link to="/" className="text-2xl font-bold text-black">
                  E-Commerce
                </Link>
                <nav className="hidden md:flex space-x-6">
                  <Link
                    to="/"
                    className="text-gray-700 hover:text-black transition-colors font-medium"
                  >
                    Home
                  </Link>
                  <Link
                    to="/products"
                    className="text-gray-700 hover:text-black transition-colors font-medium"
                  >
                    Products
                  </Link>
                  {user && (
                    <Link
                      to="/orders"
                      className="text-gray-700 hover:text-black transition-colors font-medium"
                    >
                      My Orders
                    </Link>
                  )}
                </nav>
              </div>
              <div className="flex items-center space-x-4">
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
                  <div className="flex items-center space-x-4">
                    <Link
                      to="/login"
                      className="text-sm text-gray-700 hover:text-black transition-colors font-medium"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="text-sm bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors font-medium"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Product Details */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              {data.image ? (
                <img
                  src={data.image}
                  alt={data.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-6xl">
                  📦
                </div>
              )}
            </div>
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-4">{data.name}</h1>
                <p className="text-2xl font-bold text-gray-900 mb-4">₹{data.price}</p>
                <p className="text-gray-600 leading-relaxed">{data.description}</p>
              </div>
              <button
                className="w-full bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors font-medium text-lg"
                onClick={handleAddToCart}
                disabled={addToCart.isPending}
              >
                {addToCart.isPending ? "Adding to Cart..." : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          addToCart.mutate({ product_id: data.id, quantity: 1 });
        }}
      />
    </>
  );
}
