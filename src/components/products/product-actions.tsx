"use client"
import { useState } from "react"
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  Check, 
  Truck, 
  RotateCcw, 
  Shield,
  Copy,
  Twitter,
  Facebook,
  Mail,
  X
} from "lucide-react"
import { VariantSelector } from "@/components/products/variant-selector"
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
}
interface ProductActionsProps {
  product: Product
}
export function ProductActions({ product }: ProductActionsProps) {
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState<string>("")
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const handleAddToCart = () => {
    if (!selectedSize) {
      // Could show a toast here
      alert("Please select a size")
      return
    }
    if (!selectedColor) {
      alert("Please select a color")
      return
    }
    setIsAdding(true)
    
    // Simulate adding to cart
    setTimeout(() => {
      setIsAdding(false)
      setIsAdded(true)
      
      // Reset after showing success
      setTimeout(() => {
        setIsAdded(false)
      }, 2000)
    }, 800)
  }
  const handleShare = (platform: string) => {
    const url = window.location.href
    const text = `Check out ${product.name} on Zylumine!`
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
        break
      case 'email':
        window.open(`mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`, '_blank')
        break
      case 'copy':
        navigator.clipboard.writeText(url)
        break
    }
    setShowShareMenu(false)
  }
  return (
    <div className="space-y-6">
      {/* Variant Selector */}
      <VariantSelector 
        sizes={["XS", "S", "M", "L", "XL"]} 
        colors={["Blue", "Black", "Grey", "Navy"]}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
        selectedColor={selectedColor}
        onSelectColor={setSelectedColor}
      />
      {/* Quantity Selector */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-[#efdfab]">Quantity</label>
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-xl bg-[#141833] border border-[#2a2f4d]">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="h-12 w-12 flex items-center justify-center text-[#efdfab]/70 hover:text-[#efdfab] transition-colors"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span className="w-12 text-center font-medium text-[#efdfab]">{quantity}</span>
            <button 
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="h-12 w-12 flex items-center justify-center text-[#efdfab]/70 hover:text-[#efdfab] transition-colors"
              disabled={quantity >= 10}
            >
              +
            </button>
          </div>
          <span className="text-sm text-[#efdfab]/50">Max 10 per order</span>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col gap-3 pt-4">
        {/* Add to Cart */}
        <button 
          onClick={handleAddToCart}
          disabled={isAdding || isAdded}
          className={`group relative w-full h-14 rounded-xl font-semibold text-base transition-all duration-300 overflow-hidden ${
            isAdded 
              ? 'bg-green-500 text-white' 
              : 'bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] hover:shadow-lg hover:shadow-[#cca666]/30'
          }`}
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {isAdding ? (
              <>
                <div className="h-5 w-5 border-2 border-[#0C0f25]/30 border-t-[#0C0f25] rounded-full animate-spin" />
                Adding to Cart...
              </>
            ) : isAdded ? (
              <>
                <Check className="h-5 w-5" />
                Added to Cart!
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </>
            )}
          </span>
          {!isAdding && !isAdded && (
            <span className="absolute inset-0 bg-gradient-to-r from-[#efdfab] to-[#cca666] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
          )}
        </button>
        {/* Secondary Actions */}
        <div className="flex gap-3">
          {/* Wishlist */}
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`flex-1 h-12 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
              isLiked 
                ? 'bg-red-500/20 border border-red-500/50 text-red-400' 
                : 'bg-[#141833] border border-[#2a2f4d] text-[#efdfab]/70 hover:border-[#cca666]/50 hover:text-[#efdfab]'
            }`}
          >
            <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isLiked ? 'Saved' : 'Save'}</span>
          </button>
          {/* Share */}
          <div className="relative">
            <button 
              onClick={() => setShowShareMenu(!showShareMenu)}
              className="h-12 w-12 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab]/70 flex items-center justify-center hover:border-[#cca666]/50 hover:text-[#efdfab] transition-all"
            >
              <Share2 className="h-5 w-5" />
            </button>
            {/* Share Menu */}
            {showShareMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowShareMenu(false)} />
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] shadow-xl z-50 overflow-hidden animate-fade-in">
                  <div className="p-2">
                    <button 
                      onClick={() => handleShare('twitter')}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#efdfab]/70 hover:bg-[#141833] hover:text-[#efdfab] transition-all"
                    >
                      <Twitter className="h-4 w-4" />
                      Twitter
                    </button>
                    <button 
                      onClick={() => handleShare('facebook')}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#efdfab]/70 hover:bg-[#141833] hover:text-[#efdfab] transition-all"
                    >
                      <Facebook className="h-4 w-4" />
                      Facebook
                    </button>
                    <button 
                      onClick={() => handleShare('email')}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#efdfab]/70 hover:bg-[#141833] hover:text-[#efdfab] transition-all"
                    >
                      <Mail className="h-4 w-4" />
                      Email
                    </button>
                    <div className="h-px bg-[#2a2f4d] my-2" />
                    <button 
                      onClick={() => handleShare('copy')}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#efdfab]/70 hover:bg-[#141833] hover:text-[#efdfab] transition-all"
                    >
                      <Copy className="h-4 w-4" />
                      Copy Link
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#2a2f4d]">
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#141833]/50">
          <Truck className="h-5 w-5 text-[#cca666]" />
          <span className="text-xs text-[#efdfab]/60 text-center">Free Shipping</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#141833]/50">
          <RotateCcw className="h-5 w-5 text-[#cca666]" />
          <span className="text-xs text-[#efdfab]/60 text-center">30-Day Returns</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#141833]/50">
          <Shield className="h-5 w-5 text-[#cca666]" />
          <span className="text-xs text-[#efdfab]/60 text-center">Secure Payment</span>
        </div>
      </div>
    </div>
  )
}
