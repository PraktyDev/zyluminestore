"use client"

import { CheckoutForm } from "@/components/checkout/checkout-form"
import { useCartStore, getCartTotal } from "@/store/cart-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import { useEffect, useState } from "react"

export default function CheckoutPage() {
  const { items } = useCartStore()
  const total = getCartTotal(items)
  const [isMounted, setIsMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return <div className="min-h-screen"></div>

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
           <Card>
             <CardHeader>
               <CardTitle>Shipping Information</CardTitle>
             </CardHeader>
             <CardContent>
                {/* <CheckoutForm /> */}
             </CardContent>
           </Card>
        </div>

        {/* Order Summary */}
        <div>
           <Card className="sticky top-20">
             <CardHeader>
               <CardTitle>Order Summary</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="space-y-4">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                       <div className="relative h-16 w-16 overflow-hidden rounded-md border min-w-[64px]">
                          {item.images?.[0] && (
                              <Image
                                src={item.images[0]}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                          )}
                       </div>
                       <div className="flex-1 text-sm">
                          <p className="font-medium line-clamp-2">{item.name}</p>
                          <p className="text-muted-foreground">{item.quantity} x ₦{(item.salePrice || item.price).toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">{item.selectedColor} / {item.selectedSize}</p>
                       </div>
                    </div>
                  ))}
               </div>
               
               <Separator />
               
               <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₦{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>₦0.00</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 text-base">
                    <span>Total</span>
                    <span>₦{total.toLocaleString()}</span>
                  </div>
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
