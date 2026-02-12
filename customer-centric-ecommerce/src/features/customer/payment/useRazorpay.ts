// src/features/customer/payment/useRazorpay.ts

import axios from "@/lib/api"

declare global {
  interface Window {
    Razorpay: any
  }
}

export const useRazorpay = () => {
  const loadScript = (src: string) =>
    new Promise((resolve) => {
      const script = document.createElement("script")
      script.src = src
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })

  const initiatePayment = async (orderId: number, amount: number) => {
    const loaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js")

    if (!loaded) {
      alert("Failed to load Razorpay SDK")
      return
    }

    const { data } = await axios.post("/payments/create", {
      order_id: orderId
    })

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: amount * 100,
      currency: "INR",
      name: "Centric E-Commerce",
      description: `Order #${orderId}`,
      order_id: data.razorpay_order_id,
      handler: async function (response: any) {
        await axios.post("/payments/verify", {
          ...response,
          order_id: orderId
        })

        window.location.href = `/orders/${orderId}/success`
      },
      theme: {
        color: "#000000"
      }
    }

    const paymentObject = new window.Razorpay(options)
    paymentObject.open()
  }

  return { initiatePayment }
}
