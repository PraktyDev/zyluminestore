export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  salePrice?: number
  images: string[]
  category: string
  gender: 'MEN' | 'WOMEN' | 'UNISEX'
  isFeatured: boolean
  isNew?: boolean
}

export interface FilterState {
  category: string[]
  size: string[]
  color: string[]
  priceRange: [number, number]
  sort: string
}
export interface CartItem extends Product {
  quantity: number
  selectedSize: string
  selectedColor: string
}
