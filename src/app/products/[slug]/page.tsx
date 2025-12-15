import { ImageGallery } from "@/components/products/image-gallery"
import { ProductActions } from "@/components/products/product-actions"
import { OutfitGenerator } from "@/components/ai/outfit-generator"
import { Separator } from "@/components/ui/separator"
import { Product } from "@/types"

// Mock product for detail page
const MOCK_PRODUCT: Product = 
  {
    id: "2",
    name: "Floral Summer Dress",
    slug: "floral-summer-dress",
    description: "Lightweight and breezy dress perfect for summer.",
    price: 35000,
    salePrice: 28000,
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=3046&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=3046&auto=format&fit=crop"
    ],
    category: "Dresses",
    gender: "WOMEN",
    isFeatured: true,
    isNew: true,
  }

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  // In a real app, fetch product by slug using params.slug
  const product = MOCK_PRODUCT

  const discount = product.salePrice 
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Product Gallery */}
        <ImageGallery images={product.images} />

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-muted-foreground">{product.category}</span>
                {product.isNew && (
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                        New Arrival
                    </span>
                )}
            </div>
            <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">{product.name}</h1>
            <div className="mt-4 flex items-end gap-3">
              {product.salePrice ? (
                <>
                   <span className="text-3xl font-bold">₦{product.salePrice.toLocaleString()}</span>
                   <span className="text-xl text-muted-foreground line-through">₦{product.price.toLocaleString()}</span>
                   <span className="text-sm font-medium text-destructive">Save {discount}%</span>
                </>
              ) : (
                <span className="text-3xl font-bold">₦{product.price.toLocaleString()}</span>
              )}
            </div>
          </div>

          <Separator />

          <p className="text-muted-foreground text-lg leading-relaxed">
            {product.description}
          </p>

          <ProductActions product={product} />
          
          <div className="grid grid-cols-2 gap-4 pt-8 text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                 <span>🚚 Free Delivery over ₦50,000</span>
             </div>
             <div className="flex items-center gap-2">
                 <span>↩️ 30-Day Returns</span>
             </div>
             <div className="flex items-center gap-2">
                 <span>🛡️ Secure Payment</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
