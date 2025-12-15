import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const CATEGORIES = [
  {
    name: "Women's Collection",
    slug: "women",
    description: "Elegant and trendy styles for her.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Men's Collection",
    slug: "men",
    description: "Sharp and casual looks for him.",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=2071&auto=format&fit=crop",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "The perfect finishing touches.",
    image: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=2193&auto=format&fit=crop",
  },
  {
    name: "New Arrivals",
    slug: "new-arrivals",
    description: "Fresh styles just dropped.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop",
  }
]

export default function CategoriesPage() {
  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
       <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Shop by Category</h1>
          <p className="text-muted-foreground mt-2">Find exactly what you're looking for.</p>
       </div>
       
       <div className="grid gap-6 md:grid-cols-2">
          {CATEGORIES.map((category) => (
             <Link key={category.slug} href={`/products?category=${category.slug}`} className="group">
                <Card className="overflow-hidden border-none shadow-md transition-shadow hover:shadow-xl">
                   <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                         src={category.image}
                         alt={category.name}
                         fill
                         className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                         <h2 className="text-3xl font-bold text-white mb-2">{category.name}</h2>
                         <p className="text-white/90 font-medium">{category.description}</p>
                      </div>
                   </div>
                </Card>
             </Link>
          ))}
       </div>
    </div>
  )
}
