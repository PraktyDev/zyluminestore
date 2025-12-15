"use client"

import ProductForm from "@/components/admin/product-form"
import { useParams } from "next/navigation"

export default function EditProductPage() {
  const params = useParams()
  
  // In a real app, fetch product by ID
  const MOCK_DATA = {
    name: "Classic White Tee",
    slug: "classic-white-tee",
    description: "A premium cotton t-shirt for everyday wear.",
    price: 15000,
    salePrice: 0,
    category: "T-Shirts",
    gender: "MEN",
    stock: 50,
    images: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2960&auto=format&fit=crop"
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
        <p className="text-muted-foreground">
          Update product details for ID: {params.id}
        </p>
      </div>
      <div className="rounded-md border p-6">
        {/* <ProductForm initialData={MOCK_DATA} /> */}
        <ProductForm />
      </div>
    </div>
  )
}
