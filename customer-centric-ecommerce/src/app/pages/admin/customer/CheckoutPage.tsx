// src/app/pages/customer/CheckoutPage.tsx

import { useState } from "react"
import { useAddresses } from "@/app/hooks/address/useAddresses"
import { usePlaceOrder } from "@/features/customer/orders/checkout/usePlaceOrder"
import { useNavigate } from "react-router-dom"
import { useRazorpay } from "@/features/customer/payment/useRazorpay"
import { useCart } from "@/app/hooks/useCart"

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { data: addresses, isLoading: isLoadingAddresses } = useAddresses()
  const { data: cart, isLoading: isLoadingCart } = useCart()
  const { mutate, isPending } = usePlaceOrder()
  const { initiatePayment } = useRazorpay()
  const [selectedAddress, setSelectedAddress] = useState<number | null>(null)
  const [paymentMethod, setPaymentMethod] = useState("COD")

  if (isLoadingAddresses || isLoadingCart) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    )
  }

  const addressesList = Array.isArray(addresses) ? addresses : addresses?.data || addresses?.addresses || []
  const cartItems = Array.isArray(cart) ? cart : cart?.CartItems || cart?.cartItems || cart?.items || []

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
    )
  }

  const defaultAddress =
    addressesList?.find((a: any) => a.is_default) || addressesList?.[0]

  const addressId = selectedAddress || defaultAddress?.id

  // Calculate total
  const total = cartItems.reduce((sum: number, item: any) => {
    const price = typeof item.price === 'number' ? item.price : parseFloat(item.price || '0')
    const quantity = item.quantity || 1
    return sum + (price * quantity)
  }, 0)

  const handlePlaceOrder = () => {
    if (!addressId) {
      alert("Please select an address")
      return
    }

    mutate(
      {
        address_id: addressId,
        payment_method: paymentMethod
      },
      {
        onSuccess: (data: any) => {
          if (paymentMethod === "ONLINE") {
            initiatePayment(data.order_id, data.amount || total)
          } else {
            navigate(`/customer/orders/${data.order_id || data.id}`)
          }
        },
        onError: (error: any) => {
          alert(error.response?.data?.message || "Failed to place order. Please try again.")
        }
      }
    )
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
                const price = typeof item.price === 'number' ? item.price : parseFloat(item.price || '0')
                const quantity = item.quantity || 1
                return (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.product?.name || item.name} x {quantity}
                    </span>
                    <span className="font-medium text-gray-900">
                      ₹{(price * quantity).toFixed(2)}
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-gray-900">Total</span>
                <span className="text-blue-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={isPending || !addressId || cartItems.length === 0}
              className="w-full mt-6 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
            >
              {isPending ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
