import { useState } from "react";
import { useCart } from "@/app/hooks/useCart";
import { useAddresses } from "@/app/hooks/address/useAddresses";
import { usePlaceOrder } from "@/app/hooks/order/usePlaceOrder";
import { useNavigate } from "react-router-dom";
import { useRazorpay } from "@/features/customer/payment/useRazorpay";

export default function Checkout() {
  const { data: cart, isLoading: isLoadingCart } = useCart();
  const { data: addresses, isLoading: isLoadingAddresses } = useAddresses();
  const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const placeOrder = usePlaceOrder();
  const { initiatePayment } = useRazorpay();
  const navigate = useNavigate();

  // Safely extract cart items from various possible data structures (same logic as Cart.tsx)
  const cartItems = (() => {
    if (!cart) {
      console.log("Checkout: Cart is null/undefined");
      return [];
    }
    
    console.log("Checkout: Cart data structure:", cart);
    
    // Check if data is directly an array
    if (Array.isArray(cart)) {
      console.log("Checkout: Cart is an array, length:", cart.length);
      return cart;
    }
    // Check for nested structures (most common: CartItems)
    else if (cart.CartItems && Array.isArray(cart.CartItems)) {
      console.log("Checkout: Found CartItems, length:", cart.CartItems.length);
      return cart.CartItems;
    }
    else if (cart.cartItems && Array.isArray(cart.cartItems)) {
      console.log("Checkout: Found cartItems, length:", cart.cartItems.length);
      return cart.cartItems;
    }
    else if (cart.items && Array.isArray(cart.items)) {
      console.log("Checkout: Found items, length:", cart.items.length);
      return cart.items;
    }
    else if (cart.cart && Array.isArray(cart.cart)) {
      console.log("Checkout: Found cart, length:", cart.cart.length);
      return cart.cart;
    }
    // Check if data has a data property that's an array
    else if (cart.data && Array.isArray(cart.data)) {
      console.log("Checkout: Found data, length:", cart.data.length);
      return cart.data;
    }
    // Try to find any array property in the data object
    else {
      const keys = Object.keys(cart);
      for (const key of keys) {
        if (Array.isArray(cart[key as keyof typeof cart])) {
          console.log(`Checkout: Found array in property ${key}, length:`, (cart[key as keyof typeof cart] as any[]).length);
          return cart[key as keyof typeof cart] as any[];
        }
      }
    }
    console.log("Checkout: No cart items found in any structure");
    return [];
  })();
  
  console.log("Checkout: Extracted cart items:", cartItems);

  const addressesList = Array.isArray(addresses) ? addresses : addresses?.data || addresses?.addresses || [];

  // Calculate total (matching Cart.tsx logic)
  const total = cartItems.reduce((sum: number, item: any) => {
    const product = item.Product || item.product || {};
    const price = typeof product.price === 'number' 
      ? product.price 
      : parseFloat(product.price || '0');
    const quantity = item.quantity || 1;
    const itemTotal = price * quantity;
    console.log(`Checkout: Item ${item.id} - Product: ${product.name}, Price: ${price}, Quantity: ${quantity}, Total: ${itemTotal}`);
    return sum + itemTotal;
  }, 0);
  
  console.log("Checkout: Calculated total:", total);

  const defaultAddress = addressesList?.find((a: any) => a.is_default) || addressesList?.[0];
  const addressId = selectedAddress || defaultAddress?.id;

  const handleOrder = () => {
    if (!addressId) {
      alert("Please select an address");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    placeOrder.mutate(
      {
        address_id: addressId,
        payment_method: paymentMethod,
      },
      {
        onSuccess: (data: any) => {
          if (paymentMethod === "ONLINE") {
            initiatePayment(data.order_id, data.amount || total);
          } else {
            navigate(`/customer/order-confirmation/${data.order_id || data.id}`);
          }
        },
        onError: (error: any) => {
          alert(error.response?.data?.message || "Failed to place order. Please try again.");
        },
      }
    );
  };

  if (isLoadingCart || isLoadingAddresses) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  // Show empty cart message only if cart is truly empty
  if (!cart) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-4">Add items to your cart before checkout</p>
          <button
            onClick={() => navigate("/")}
            className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Address and Payment */}
        <div className="lg:col-span-2 space-y-6">
          {/* Address Selection */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Address</h2>
            {addressesList.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">No addresses found. Please add an address.</p>
                <button
                  onClick={() => navigate("/customer/profile")}
                  className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800"
                >
                  Add Address
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {addressesList.map((addr: any) => (
                  <div
                    key={addr.id}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                      addressId === addr.id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedAddress(addr.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        {addr.is_default && (
                          <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full mb-2">
                            Default Address
                          </span>
                        )}
                        <p className="font-medium text-gray-900">{addr.address_line1}</p>
                        {addr.address_line2 && (
                          <p className="text-gray-600">{addr.address_line2}</p>
                        )}
                        <p className="text-gray-600">
                          {addr.city}, {addr.state} {addr.postal_code}
                        </p>
                        <p className="text-gray-600">{addr.country}</p>
                      </div>
                      {addressId === addr.id && (
                        <div className="ml-4">
                          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Method</h2>
            <div className="space-y-3">
              <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                paymentMethod === "COD"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}>
                <input
                  type="radio"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-3 w-4 h-4 text-blue-600"
                />
                <div>
                  <span className="font-medium text-gray-900">Cash on Delivery</span>
                  <p className="text-sm text-gray-600">Pay when you receive the order</p>
                </div>
              </label>

              <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                paymentMethod === "ONLINE"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}>
                <input
                  type="radio"
                  value="ONLINE"
                  checked={paymentMethod === "ONLINE"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-3 w-4 h-4 text-blue-600"
                />
                <div>
                  <span className="font-medium text-gray-900">Online Payment</span>
                  <p className="text-sm text-gray-600">Pay securely with Razorpay</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cartItems.map((item: any) => {
                // Match Cart.tsx structure exactly
                const product = item.Product || item.product || {};
                const quantity = item.quantity || 1;
                const price = typeof product.price === 'number' 
                  ? product.price 
                  : parseFloat(product.price || '0');
                const itemTotal = price * quantity;
                const productName = product.name || "Product";
                
                return (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {productName} x {quantity}
                    </span>
                    <span className="font-medium text-gray-900">
                      ₹{itemTotal.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-gray-900">Total</span>
                <span className="text-blue-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleOrder}
              disabled={placeOrder.isPending || !addressId || cartItems.length === 0}
              className="w-full mt-6 bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
            >
              {placeOrder.isPending ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
