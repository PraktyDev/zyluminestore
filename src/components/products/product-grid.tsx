"use client"
import { ProductCard } from "@/components/products/product-card"
import { Package, Search } from "lucide-react"
import Link from "next/link"
interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  salePrice?: number
  images: string[]
  category: string
  gender: string
  isFeatured?: boolean
  isNew?: boolean
  rating?: number
  colors?: string[]
}
interface ProductGridProps {
  products: Product[]
  viewMode?: "grid" | "large"
  isLoading?: boolean
}
export function ProductGrid({ products, viewMode = "grid", isLoading = false }: ProductGridProps) {
  // Loading State
  if (isLoading) {
    return (
      <div className={`grid gap-6 ${
        viewMode === "grid" 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      }`}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] overflow-hidden">
              <div className="aspect-[3/4] bg-[#141833]" />
              <div className="p-4 space-y-3">
                <div className="h-3 w-16 bg-[#141833] rounded" />
                <div className="h-4 w-3/4 bg-[#141833] rounded" />
                <div className="h-5 w-1/2 bg-[#141833] rounded" />
                <div className="flex gap-1.5">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-5 w-5 bg-[#141833] rounded-full" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }
  // Empty State
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="h-20 w-20 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] flex items-center justify-center mb-6">
          <Package className="h-10 w-10 text-[#cca666]" />
        </div>
        <h3 className="text-xl font-semibold text-[#efdfab] mb-2">No products found</h3>
        <p className="text-[#efdfab]/60 text-center max-w-md mb-6">
          We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
        </p>
        <div className="flex gap-4">
          <button className="px-6 py-2.5 rounded-xl border border-[#2a2f4d] text-[#efdfab]/70 hover:border-[#cca666]/30 hover:text-[#efdfab] transition-all">
            Clear Filters
          </button>
          <Link 
            href="/products"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-medium"
          >
            View All Products
          </Link>
        </div>
      </div>
    )
  }
  return (
    <div className={`grid gap-6 ${
      viewMode === "grid" 
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
    }`}>
      {products.map((product, index) => (
        <div
          key={product.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <ProductCard product={product} viewMode={viewMode} />
        </div>
      ))}
    </div>
  )
}
