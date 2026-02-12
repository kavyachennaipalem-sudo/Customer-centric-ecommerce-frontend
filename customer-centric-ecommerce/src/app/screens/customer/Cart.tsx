import { Link } from "react-router-dom";
import { useCart, useRemoveFromCart } from "@/app/hooks/useCart";
import { useAuth } from "@/lib/auth/AuthContext";
import { ShoppingCart, ArrowLeft, Trash2 } from "lucide-react";

export default function Cart() {
  const { data, isLoading, isError } = useCart();
  const { user } = useAuth();
  const removeFromCart = useRemoveFromCart();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please login to view your cart</h2>
          <Link
            to="/login"
            className="inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-red-600">Error loading cart</h2>
          <p className="text-gray-600 mb-4">Please try again later.</p>
          <Link
            to="/"
            className="inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  // Handle different possible response structures
  let cartItems: any[] = [];
  
  if (data) {
    // Debug: Log the data structure to console (remove in production)
    console.log("Cart data structure:", data);
    
    // Check if data is directly an array
    if (Array.isArray(data)) {
      cartItems = data;
    }
    // Check for nested structures (most common: CartItems)
    else if (data.CartItems && Array.isArray(data.CartItems)) {
      cartItems = data.CartItems;
    }
    else if (data.cartItems && Array.isArray(data.cartItems)) {
      cartItems = data.cartItems;
    }
    else if (data.items && Array.isArray(data.items)) {
      cartItems = data.items;
    }
    else if (data.cart && Array.isArray(data.cart)) {
      cartItems = data.cart;
    }
    // Check if data has a data property that's an array
    else if (data.data && Array.isArray(data.data)) {
      cartItems = data.data;
    }
    // Try to find any array property in the data object
    else {
      const keys = Object.keys(data);
      for (const key of keys) {
        if (Array.isArray(data[key as keyof typeof data])) {
          cartItems = data[key as keyof typeof data] as any[];
          console.log(`Found cart items in property: ${key}`);
          break;
        }
      }
    }
  }

  console.log("Extracted cart items:", cartItems);
  const isEmpty = !cartItems || cartItems.length === 0;

  return (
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
                <Link
                  to="/orders"
                  className="text-gray-700 hover:text-black transition-colors font-medium"
                >
                  My Orders
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/cart"
                className="relative p-2 text-black font-semibold"
              >
                <ShoppingCart className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Cart Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center mb-6">
          <Link
            to="/products"
            className="flex items-center text-gray-600 hover:text-black transition-colors mr-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Continue Shopping
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {isEmpty ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some products to your cart to get started.</p>
            <Link
              to="/products"
              className="inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors font-medium"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-200">
              {cartItems.map((item: any) => {
                const product = item.Product || item.product || {};
                const quantity = item.quantity || 1;
                const price = product.price || 0;
                const total = price * quantity;

                return (
                  <div key={item.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <span className="text-2xl">📦</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900">
                          {product.name || "Product"}
                        </h3>
                        <p className="text-gray-600">Quantity: {quantity}</p>
                        <p className="text-gray-900 font-semibold mt-1">
                          ₹{total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        if (window.confirm("Are you sure you want to remove this item from your cart?")) {
                          removeFromCart.mutate(item.id);
                        }
                      }}
                      disabled={removeFromCart.isPending}
                      className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Remove from cart"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total:</span>
                <span className="text-2xl font-bold text-gray-900">
                  ₹{cartItems.reduce((sum: number, item: any) => {
                    const product = item.Product || item.product || {};
                    const price = product.price || 0;
                    const quantity = item.quantity || 1;
                    return sum + (price * quantity);
                  }, 0).toFixed(2)}
                </span>
              </div>
              <Link
                to="/checkout"
                className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors font-medium text-center block"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
