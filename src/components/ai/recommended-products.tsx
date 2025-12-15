
import { ProductCard } from "@/components/products/product-card"
import { Product } from "@/types"
import { Sparkles } from "lucide-react"

// Mock recommended data
const RECOMMENDED_PRODUCTS: Product[] = [
  {
    id: "5",
    name: "Slim Fit Chinos",
    slug: "slim-fit-chinos",
    description: "Versatile chinos for any occasion.",
    price: 18000,
    images: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=2787&auto=format&fit=crop"],
    category: "Pants",
    gender: "MEN",
    isFeatured: false
  },
  {
      id: "6",
      name: "Leather Tote Bag",
      slug: "leather-tote-bag",
      description: "Spacious and stylish leather tote.",
      price: 45000,
      images: ["https://images.unsplash.com/photo-1590874103328-3c9f28c2e6f4?q=80&w=2800&auto=format&fit=crop"],
      category: "Accessories",
      gender: "WOMEN",
      isNew: true,
      isFeatured: false
  }
]

export function RecommendedProducts() {
  return (
    <div className="space-y-4">
        <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Recommended for You</h2>
        </div>
        <p className="text-muted-foreground text-sm">
            Based on your recent views and orders.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {RECOMMENDED_PRODUCTS.map((product) => (
                <div key={product.id} className="relative group">
                    <ProductCard product={product} />
                    <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        Because you bought "Classic Tee"
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}
