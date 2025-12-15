import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters } from "@/components/products/product-filters"
import { Product } from "@/types"

// Temporary mock data
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic Denim Jacket",
    slug: "classic-denim-jacket",
    description: "A timeless denim jacket for all seasons.",
    price: 45000,
    images: ["https://images.unsplash.com/photo-1576995853123-5a297da74241?q=80&w=3000&auto=format&fit=crop"],
    category: "Jackets",
    gender: "MEN",
    isFeatured: true,
    isNew: true,
  },
  {
    id: "2",
    name: "Floral Summer Dress",
    slug: "floral-summer-dress",
    description: "Lightweight and breezy dress perfect for summer.",
    price: 35000,
    salePrice: 28000,
    images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=3046&auto=format&fit=crop"],
    category: "Dresses",
    gender: "WOMEN",
    isFeatured: true,
  },
  {
    id: "3",
    name: "Urban Cargo Pants",
    slug: "urban-cargo-pants",
    description: "Functional and stylish cargo pants.",
    price: 42000,
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=2797&auto=format&fit=crop"],
    category: "Pants",
    gender: "UNISEX",
    isFeatured: false,
  },
  {
    id: "4",
    name: "Cotton Graphic Tee",
    slug: "cotton-graphic-tee",
    description: "Premium cotton tee with unique graphic print.",
    price: 15000,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2000&auto=format&fit=crop"],
    category: "T-Shirts",
    gender: "MEN",
    isFeatured: false,
    isNew: true,
  }
]

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shop All Products</h1>
          <p className="text-muted-foreground mt-2">
            Explore our latest collection of premium fashion.
          </p>
        </div>
        {/* Placeholder for Sort/Filter Controls */}
        <div className="flex items-center gap-2">
           <span className="text-sm text-muted-foreground">Showing {MOCK_PRODUCTS.length} products</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-8 md:flex-row mt-8">
        <aside className="w-full md:w-[240px] lg:w-[280px] shrink-0">
             <div className="sticky top-20">
                <ProductFilters />
             </div>
        </aside>
        <div className="flex-1">
            <ProductGrid products={MOCK_PRODUCTS} />
        </div>
      </div>
    </div>
  )
}
