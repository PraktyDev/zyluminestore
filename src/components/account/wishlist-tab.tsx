"use client"

import { ProductCard } from "@/components/products/product-card"
import { Product } from "@/types"

// Mock wishlist data
const WISHLIST_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic White Tee",
    slug: "classic-white-tee",
    description: "A premium cotton t-shirt for everyday wear.",
    price: 15000,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2960&auto=format&fit=crop"],
    category: "T-Shirts",
    gender: "MEN",
    isFeatured: true
  },
  {
      id: "2",
      name: "Floral Summer Dress",
      slug: "floral-summer-dress",
      description: "Lightweight and breezy dress perfect for summer.",
      price: 35000,
      salePrice: 28000,
      images: [
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=3046&auto=format&fit=crop",
      ],
      category: "Dresses",
      gender: "WOMEN",
      isFeatured: true,
      isNew: true,
  }
]

export function WishlistTab() {
  if (WISHLIST_PRODUCTS.length === 0) {
      return (
          <div className="text-center py-12">
              <p className="text-muted-foreground">Your wishlist is empty.</p>
          </div>
      )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {WISHLIST_PRODUCTS.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
