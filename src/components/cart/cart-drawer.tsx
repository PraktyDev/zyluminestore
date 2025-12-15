"use client"

import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCartStore, getCartCount, getCartTotal } from "@/store/cart-store"
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function CartDrawer() {
  const { items, removeItem, updateQuantity } = useCartStore()
  const count = getCartCount(items)
  const total = getCartTotal(items)
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Prevent hydration error
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return (
      <Button variant="ghost" size="icon" className="relative">
        <ShoppingCart className="h-5 w-5" />
        <span className="sr-only">Cart</span>
      </Button>
    )
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
             <span className="absolute -top-1 right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                {count}
             </span>
          )}
          <span className="sr-only">Cart</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col p-4 sm:max-w-lg">
        <SheetHeader className="">
          <SheetTitle>Cart ({count})</SheetTitle>
        </SheetHeader>
        <Separator />
        {items.length > 0 ? (
           <>
            <ScrollArea className="flex-1 -mr-4 pr-4">
              <div className="flex flex-col gap-4 py-4">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex space-x-4">
                    <div className="relative h-24 w-24 overflow-hidden rounded-md border">
                       {item.images?.[0] && (
                            <Image
                                src={item.images[0]}
                                alt={item.name}
                                fill
                                className="object-cover"
                            />
                       )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                        <div className="grid gap-1">
                             <Link href={`/products/${item.slug}`} className="font-medium hover:underline" onClick={() => setIsOpen(false)}>
                                {item.name}
                             </Link>
                             <div className="text-sm text-muted-foreground">
                                {item.selectedColor} / {item.selectedSize}
                             </div>
                             <div className="text-sm font-semibold">
                                ₦{(item.salePrice || item.price).toLocaleString()}
                             </div>
                        </div>
                        <div className="flex items-center gap-2">
                             <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                             >
                                <Minus className="h-3 w-3" />
                             </Button>
                             <span className="w-8 text-center text-sm">{item.quantity}</span>
                             <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                             >
                                <Plus className="h-3 w-3" />
                             </Button>
                             <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 ml-auto text-muted-foreground hover:text-destructive"
                                onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)}
                             >
                                <Trash2 className="h-4 w-4" />
                             </Button>
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="space-y-4 pt-4">
                <Separator />
                <div className="space-y-1.5 text-sm">
                    <div className="flex">
                        <span className="flex-1">Subtotal</span>
                        <span>₦{total.toLocaleString()}</span>
                    </div>
                    <div className="flex text-muted-foreground">
                         <span className="flex-1">Shipping</span>
                         <span>Calculated at checkout</span>
                    </div>
                </div>
                <SheetFooter>
                    <SheetTrigger asChild>
                        <Link href="/checkout" className={cn("w-full", count === 0 && "pointer-events-none opacity-80")}>
                            <Button className="w-full" disabled={count === 0}>
                                Checkout
                            </Button>
                        </Link>
                    </SheetTrigger>
                </SheetFooter>
            </div>
           </>
        ) : (
            <div className="flex h-full flex-col items-center justify-center space-y-4">
                <ShoppingCart className="h-16 w-16 text-muted-foreground" />
                <p className="text-xl font-medium text-muted-foreground">Your cart is empty</p>
                <SheetTrigger asChild>
                    <Link href="/products">
                        <Button variant="outline">Start Shopping</Button>
                    </Link>
                </SheetTrigger>
            </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
