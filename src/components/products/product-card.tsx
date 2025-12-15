"use client"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingBag, Star, Eye } from "lucide-react"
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
interface ProductCardProps {
  product: Product
  viewMode?: "grid" | "large"
}
const COLOR_MAP: Record<string, string> = {
  "Black": "#000000",
  "White": "#FFFFFF",
  "Navy": "#1e3a5f",
  "Grey": "#6b7280",
  "Beige": "#d4c4a8",
  "Red": "#dc2626",
  "Blue": "#3b82f6",
  "Gold": "#cca666",
  "Cream": "#f5f5dc",
  "Brown": "#8b4513",
  "Olive": "#808000",
  "Khaki": "#c3b091",
  "Floral": "#ff69b4",
}
export function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(price)
  }
  const discountPercentage = product.salePrice 
    ? Math.round((1 - product.salePrice / product.price) * 100)
    : 0
  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] overflow-hidden transition-all duration-500 group-hover:border-[#cca666]/30 group-hover:shadow-xl group-hover:shadow-[#cca666]/10">
        {/* Image Container */}
        <Link href={`/products/${product.slug}`}>
          <div className={`relative overflow-hidden ${viewMode === "large" ? 'aspect-[3/4]' : 'aspect-[3/4]'}`}>
            {/* Loading Skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-[#141833] animate-pulse" />
            )}
            
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className={`object-cover transition-all duration-700 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              } group-hover:scale-110`}
              onLoad={() => setImageLoaded(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
              {product.isNew && (
                <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] text-xs font-bold shadow-lg shadow-[#cca666]/30">
                  New
                </span>
              )}
              {product.salePrice && (
                <span className="px-2.5 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-500/30">
                  -{discountPercentage}%
                </span>
              )}
              {product.isFeatured && !product.isNew && !product.salePrice && (
                <span className="px-2.5 py-1 rounded-full bg-[#efdfab] text-[#0C0f25] text-xs font-bold">
                  Featured
                </span>
              )}
            </div>
            {/* Quick Actions */}
            <div className={`absolute top-3 right-3 flex flex-col gap-2 z-10 transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}>
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  setIsLiked(!isLiked)
                }}
                className={`h-10 w-10 rounded-full backdrop-blur-sm border flex items-center justify-center transition-all duration-300 ${
                  isLiked 
                    ? 'bg-red-500 border-red-500 text-white' 
                    : 'bg-[#0C0f25]/80 border-[#2a2f4d] text-[#efdfab] hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  // Quick view logic
                }}
                className="h-10 w-10 rounded-full bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] transition-all hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]"
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
            {/* Quick Add Button */}
            <div className={`absolute bottom-3 left-3 right-3 z-10 transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  // Add to cart logic
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-[#cca666]/30 active:scale-95"
              >
                <ShoppingBag className="h-4 w-4" />
                Quick Add
              </button>
            </div>
          </div>
        </Link>
        {/* Content */}
        <div className="p-4">
          {/* Category & Rating */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#cca666] uppercase tracking-wider font-medium">
              {product.category}
            </span>
            {product.rating && (
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[#cca666] text-[#cca666]" />
                <span className="text-xs text-[#efdfab]/70 font-medium">{product.rating}</span>
              </div>
            )}
          </div>
          {/* Name */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-semibold text-[#efdfab] mb-2 line-clamp-1 group-hover:text-[#cca666] transition-colors duration-300">
              {product.name}
            </h3>
          </Link>
          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            {product.salePrice ? (
              <>
                <span className="text-lg font-bold text-[#efdfab]">
                  {formatPrice(product.salePrice)}
                </span>
                <span className="text-sm text-[#efdfab]/40 line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-[#efdfab]">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 4).map((color, idx) => (
                <span 
                  key={idx}
                  className={`h-5 w-5 rounded-full transition-transform hover:scale-110 ${
                    color === 'White' ? 'border border-[#2a2f4d]' : ''
                  }`}
                  style={{ 
                    backgroundColor: COLOR_MAP[color] || color.toLowerCase() 
                  }}
                  title={color}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-[#efdfab]/50 ml-1">
                  +{product.colors.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
