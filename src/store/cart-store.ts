// import { create } from 'zustand'
// import { persist, createJSONStorage } from 'zustand/middleware'
// import { CartItem, Product } from '@/types'

// interface CartState {
//   items: CartItem[]
//   addItem: (product: Product, size: string, color: string) => void
//   removeItem: (productId: string, size: string, color: string) => void
//   updateQuantity: (productId: string, size: string, color: string, quantity: number) => void
//   clearCart: () => void
// }

// // Helper functions to compute derived values
// export const getCartCount = (items: CartItem[]) => 
//   items.reduce((acc, item) => acc + item.quantity, 0)

// export const getCartTotal = (items: CartItem[]) => 
//   items.reduce((acc, item) => {
//     const price = item.salePrice || item.price
//     return acc + price * item.quantity
//   }, 0)

// export const useCartStore = create<CartState>()(
//   persist(
//     (set, get) => ({
//       items: [],
//       addItem: (product, size, color) => {
//         const { items } = get()
//         const existingItem = items.find(
//           (item) =>
//             item.id === product.id &&
//             item.selectedSize === size &&
//             item.selectedColor === color
//         )

//         if (existingItem) {
//           set({
//             items: items.map((item) =>
//               item.id === product.id &&
//               item.selectedSize === size &&
//               item.selectedColor === color
//                 ? { ...item, quantity: item.quantity + 1 }
//                 : item
//             ),
//           })
//         } else {
//           set({
//             items: [
//               ...items,
//               { ...product, selectedSize: size, selectedColor: color, quantity: 1 },
//             ],
//           })
//         }
//       },
//       removeItem: (id, size, color) => {
//         set({
//           items: get().items.filter(
//             (item) =>
//               !(item.id === id && item.selectedSize === size && item.selectedColor === color)
//           ),
//         })
//       },
//       updateQuantity: (id, size, color, quantity) => {
//         if (quantity < 1) return
//         set({
//           items: get().items.map((item) =>
//             item.id === id && item.selectedSize === size && item.selectedColor === color
//               ? { ...item, quantity }
//               : item
//           ),
//         })
//       },
//       clearCart: () => set({ items: [] }),
//     }),
//     {
//       name: "cart-storage",
//       storage:
//         typeof window !== "undefined"
//           ? createJSONStorage(() => localStorage)
//           : undefined,
//     }
//   )
// )

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { CartItem, Product } from "@/types"

interface CartState {
  items: CartItem[]
  addItem: (product: Product, size: string, color: string) => void
  removeItem: (productId: string, size: string, color: string) => void
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number
  ) => void
  clearCart: () => void
}

/* ---------- Helpers ---------- */

export const getCartCount = (items: CartItem[]) =>
  items.reduce((acc, item) => acc + item.quantity, 0)

export const getCartTotal = (items: CartItem[]) =>
  items.reduce((acc, item) => {
    const price = item.salePrice || item.price
    return acc + price * item.quantity
  }, 0)

/* ---------- Store ---------- */

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, size, color) => {
        const { items } = get()
        const existingItem = items.find(
          (item) =>
            item.id === product.id &&
            item.selectedSize === size &&
            item.selectedColor === color
        )

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === product.id &&
              item.selectedSize === size &&
              item.selectedColor === color
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
        } else {
          set({
            items: [
              ...items,
              {
                ...product,
                selectedSize: size,
                selectedColor: color,
                quantity: 1,
              },
            ],
          })
        }
      },

      removeItem: (id, size, color) => {
        set({
          items: get().items.filter(
            (item) =>
              !(
                item.id === id &&
                item.selectedSize === size &&
                item.selectedColor === color
              )
          ),
        })
      },

      updateQuantity: (id, size, color, quantity) => {
        if (quantity < 1) return
        set({
          items: get().items.map((item) =>
            item.id === id &&
            item.selectedSize === size &&
            item.selectedColor === color
              ? { ...item, quantity }
              : item
          ),
        })
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
      storage:
        typeof window !== "undefined"
          ? createJSONStorage(() => localStorage)
          : undefined,
    }
  )
)
