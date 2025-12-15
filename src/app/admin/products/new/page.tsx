"use client"

import ProductForm from "@/components/admin/product-form"


export default function NewProductPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Product</h1>
        <p className="text-muted-foreground">
          Add a new product to your catalog.
        </p>
      </div>
      <div className="rounded-md border p-6">
        <ProductForm />
      </div>
    </div>
  )
}
