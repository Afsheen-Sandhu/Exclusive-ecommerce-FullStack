"use client"
import React, { useEffect, useMemo, useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "@/lib/redux/store"
import { useRouter } from "next/navigation"
import axios from "axios"
import { setCartItems } from "@/lib/redux/slices/CartSlice"
import { ShippingForm, ShippingFormValues } from "./ShippingForm"
import { PaymentSection } from "./PaymentSection"
import { OrderSummary } from "./OrderSummary"

export function Checkout() {
  const router = useRouter()
  const dispatch = useDispatch()
  const cartItems = useSelector((state: RootState) => state.cart.items)
  const [userId, setUserId] = useState<string | null>(null)
  const [placing, setPlacing] = useState(false)

  // redirect if empty
  useEffect(() => {
    if (!cartItems || cartItems.length === 0) router.push("/cart")
  }, [cartItems, router])

  // hydrate user + cart
  useEffect(() => {
    let mounted = true
    const fetchUserAndCart = async () => {
      try {
        const res = await axios.get("/api/auth/me", { withCredentials: true })
        if (!mounted) return
        const user = res.data?.user
        if (user) {
          setUserId(user._id || user.id || null)
          try {
            const cartRes = await axios.get("/api/cart", { withCredentials: true })
            if (mounted && Array.isArray(cartRes.data?.items)) {
              dispatch(setCartItems(cartRes.data.items))
            }
          } catch (_) {}
        }
      } catch (_) {}
    }
    fetchUserAndCart()
    return () => {
      mounted = false
    }
  }, [dispatch])

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item: any) => sum + item.price * item.quantity, 0),
    [cartItems]
  )
  const shipping = useMemo(() => (subtotal > 0 ? 10 : 0), [subtotal])
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping])

  const handlePlaceOrder = async (data: ShippingFormValues) => {
    setPlacing(true)
    try {
      if (userId) {
        await axios.put("/api/cart", { items: cartItems }, { withCredentials: true })
      }
      // TODO: save order to DB
      router.push("/order/success")
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="w-full mx-auto px-2 md:px-4 lg:px-6 py-6">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-8 space-y-6">
          <ShippingForm onSubmit={handlePlaceOrder} disabled={placing} />
        </div>
        <div className="lg:col-span-4">
          <div className="md:sticky md:top-20 ">
            <OrderSummary cartItems={cartItems} subtotal={subtotal} shipping={shipping} total={total} />
          <PaymentSection />

          </div>
        </div>
      </div>
    </div>
  )
}
