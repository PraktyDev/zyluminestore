"use client"

import { Product } from "@/types"
import { ProductCard } from "@/components/products/product-card"
import { Button } from "@/components/ui/button"
import { Sparkles, RefreshCcw } from "lucide-react"
import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface OutfitGeneratorProps {
    currentProduct: Product
}

// Mock data for outfits
const MOCK_OUTFITS = [
    {
        id: "outfit-1",
        name: "Summer Breeze",
        description: "Perfect for a sunny day out.",
        products: [
            {
                id: "3",
                name: "Denim Jacket",
                slug: "denim-jacket",
                price: 45000,
                images: ["https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=2788&auto=format&fit=crop"],
                category: "Jackets",
                gender: "WOMEN"
            },
            {
                id: "4",
                name: "White Sneakers",
                slug: "white-sneakers",
                price: 25000,
                images: ["https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=2825&auto=format&fit=crop"],
                category: "Shoes",
                gender: "UNISEX"
            }
        ]
    }
]

export function OutfitGenerator({ currentProduct }: OutfitGeneratorProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [outfit, setOutfit] = useState<any>(null)

    const generateOutfit = () => {
        setIsLoading(true)
        setOutfit(null)
        // Simulate AI generation
        setTimeout(() => {
            setIsLoading(false)
            setOutfit(MOCK_OUTFITS[0])
        }, 2000)
    }

    return (
        <div className="space-y-6 border rounded-xl p-6 bg-secondary/10">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        AI Outfit Generator
                    </h3>
                    <p className="text-muted-foreground text-sm">
                        Get AI-curated matching items for this look.
                    </p>
                </div>
                {!outfit && (
                    <Button onClick={generateOutfit} disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            "Generate Outfit"
                        )}
                    </Button>
                )}
            </div>

            {isLoading && (
                <div className="grid grid-cols-2 gap-4">
                    <Skeleton className="h-[300px] w-full rounded-xl" />
                    <Skeleton className="h-[300px] w-full rounded-xl" />
                </div>
            )}

            {outfit && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex items-center justify-between">
                        <div>
                             <h4 className="font-medium text-lg">{outfit.name}</h4>
                             <p className="text-sm text-muted-foreground">{outfit.description}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={generateOutfit}>
                            <RefreshCcw className="mr-2 h-4 w-4" />
                            Regenerate
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {outfit.products.map((product: Product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
