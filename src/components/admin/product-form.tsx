// "use client"

// import { zodResolver } from "@hookform/resolvers/zod"
// import { useForm } from "react-hook-form"
// import { z } from "zod"
// import { Button } from "@/components/ui/button"
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
//   FormDescription
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { useState } from "react"
// import { Loader2, Upload } from "lucide-react"

// const formSchema = z.object({
//   name: z.string().min(2, {
//     message: "Name must be at least 2 characters.",
//   }),
//   slug: z.string().min(2, {
//     message: "Slug must be at least 2 characters.",
//   }),
//   description: z.string().min(10, {
//     message: "Description must be at least 10 characters.",
//   }),
//   price: z.coerce.number().min(0, { message: "Price must be 0 or greater." }),
//   salePrice: z.coerce.number().min(0).optional(),
//   category: z.string().min(1, { message: "Please select a category." }),
//   gender: z.enum(["MEN", "WOMEN", "UNISEX"]),
//   stock: z.coerce.number().min(0, { message: "Stock must be 0 or greater." }),
//   images: z.string().url().optional().or(z.literal('')),
// })

// interface ProductFormProps {
//     initialData?: any
// }

// export function ProductForm({ initialData }: ProductFormProps) {
//   const [isLoading, setIsLoading] = useState(false)

//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: initialData || {
//       name: "",
//       slug: "",
//       description: "",
//       price: 0,
//       salePrice: 0,
//       category: "",
//       gender: "UNISEX",
//       stock: 0,
//       images: "",
//     },
//   })

//   function onSubmit(values: z.infer<typeof formSchema>) {
//     setIsLoading(true)
//     console.log(values)
    
//     // Simulate API call
//     setTimeout(() => {
//         setIsLoading(false)
//         alert("Product saved! (Mock)")
//     }, 1500)
//   }

//   return (
//     <Form {...form}>
//       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
//         <div className="grid gap-6 md:grid-cols-2">
//             <FormField
//             control={form.control}
//             name="name"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Name</FormLabel>
//                 <FormControl>
//                     <Input placeholder="Product Name" {...field} />
//                 </FormControl>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//             <FormField
//             control={form.control}
//             name="slug"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Slug</FormLabel>
//                 <FormControl>
//                     <Input placeholder="product-slug" {...field} />
//                 </FormControl>
//                 <FormDescription>URL friendly name</FormDescription>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//         </div>
        
//         <FormField
//           control={form.control}
//           name="description"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Description</FormLabel>
//               <FormControl>
//                 <Textarea placeholder="Product description" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <div className="grid gap-6 md:grid-cols-3">
//             <FormField
//             control={form.control}
//             name="price"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Price (₦)</FormLabel>
//                 <FormControl>
//                     <Input type="number" placeholder="0.00" {...field} />
//                 </FormControl>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//             <FormField
//             control={form.control}
//             name="salePrice"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Sale Price (₦)</FormLabel>
//                 <FormControl>
//                     <Input type="number" placeholder="0.00" {...field} />
//                 </FormControl>
//                 <FormDescription>Optional</FormDescription>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//             <FormField
//             control={form.control}
//             name="stock"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Stock / Quantity</FormLabel>
//                 <FormControl>
//                     <Input type="number" placeholder="0" {...field} />
//                 </FormControl>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//         </div>

//         <div className="grid gap-6 md:grid-cols-2">
//             <FormField
//             control={form.control}
//             name="category"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Category</FormLabel>
//                 <Select onValueChange={field.onChange} defaultValue={field.value}>
//                     <FormControl>
//                     <SelectTrigger>
//                         <SelectValue placeholder="Select a category" />
//                     </SelectTrigger>
//                     </FormControl>
//                     <SelectContent>
//                         <SelectItem value="T-Shirts">T-Shirts</SelectItem>
//                         <SelectItem value="Dresses">Dresses</SelectItem>
//                         <SelectItem value="Jackets">Jackets</SelectItem>
//                         <SelectItem value="Shoes">Shoes</SelectItem>
//                     </SelectContent>
//                 </Select>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//             <FormField
//             control={form.control}
//             name="gender"
//             render={({ field }) => (
//                 <FormItem>
//                 <FormLabel>Gender</FormLabel>
//                 <Select onValueChange={field.onChange} defaultValue={field.value}>
//                     <FormControl>
//                     <SelectTrigger>
//                         <SelectValue placeholder="Select gender" />
//                     </SelectTrigger>
//                     </FormControl>
//                     <SelectContent>
//                         <SelectItem value="MEN">Men</SelectItem>
//                         <SelectItem value="WOMEN">Women</SelectItem>
//                         <SelectItem value="UNISEX">Unisex</SelectItem>
//                     </SelectContent>
//                 </Select>
//                 <FormMessage />
//                 </FormItem>
//             )}
//             />
//         </div>

//         <FormField
//           control={form.control}
//           name="images"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Image URL (Mock Upload)</FormLabel>
//               <FormControl>
//                  <div className="flex gap-2">
//                     <Input placeholder="https://..." {...field} />
//                     <Button variant="outline" size="icon" type="button">
//                         <Upload className="h-4 w-4" />
//                     </Button>
//                  </div>
//               </FormControl>
//               <FormDescription>Enter an image URL directly for now.</FormDescription>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
        
//         <Button type="submit" disabled={isLoading}>
//           {isLoading ? (
//              <>
//                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                Saving...
//              </>
//           ) : (
//              "Save Product"
//           )}
//         </Button>
//       </form>
//     </Form>
//   )
// }


import React from 'react'

const ProductForm = () => {
  return (
    <div>ProductForm</div>
  )
}

export default ProductForm