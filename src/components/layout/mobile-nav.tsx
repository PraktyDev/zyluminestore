// "use client"

// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
// import { Menu } from "lucide-react"
// import Link from "next/link"
// import { useState } from "react"

// export function MobileNav() {
//   const [open, setOpen] = useState(false)

//   return (
//     <Sheet open={open} onOpenChange={setOpen}>
//       <SheetTrigger asChild>
//         <button className="mr-2 md:hidden">
//           <Menu className="h-6 w-6" />
//           <span className="sr-only">Toggle Menu</span>
//         </button>
//       </SheetTrigger>
//       <SheetContent side="left" className="pr-0">
//         <Link href="/" className="mb-8 flex items-center" onClick={() => setOpen(false)}>
//           <span className="text-lg font-bold">Zylumine</span>
//         </Link>
//         <div className="flex flex-col space-y-4">
//             <Link href="/products" className="text-sm font-medium transition-colors hover:text-foreground/80" onClick={() => setOpen(false)}>Shop</Link>
//             <Link href="/categories" className="text-sm font-medium transition-colors hover:text-foreground/80" onClick={() => setOpen(false)}>Categories</Link>
//             <Link href="/new-arrivals" className="text-sm font-medium transition-colors hover:text-foreground/80" onClick={() => setOpen(false)}>New Arrivals</Link>
//             <div className="h-px bg-border my-4" />
//             <Link href="/cart" className="text-sm font-medium transition-colors hover:text-foreground/80" onClick={() => setOpen(false)}>Cart</Link>
//             <Link href="/auth/login" className="text-sm font-medium transition-colors hover:text-foreground/80" onClick={() => setOpen(false)}>Account</Link>
//         </div>
//       </SheetContent>
//     </Sheet>
//   )
// }


"use client"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X, Sparkles, ChevronRight, ShoppingBag, User, Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
export function MobileNav() {
  const [open, setOpen] = useState(false)
  const navLinks = [
    { href: "/products", label: "Shop", icon: ShoppingBag },
    { href: "/categories", label: "Categories", icon: ChevronRight },
    { href: "/new-arrivals", label: "New Arrivals", icon: Sparkles },
  ]
  const secondaryLinks = [
    { href: "/cart", label: "Shopping Cart" },
    { href: "/auth/login", label: "My Account" },
    { href: "/tracking", label: "Track Order" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ]
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="group mr-3 md:hidden relative h-10 w-10 rounded-xl bg-[#141833]/80 border border-[#2a2f4d] flex items-center justify-center transition-all duration-300 hover:border-[#cca666]/50 hover:bg-[#cca666]/10">
          <Menu className="h-5 w-5 text-[#efdfab]/80 transition-all duration-300 group-hover:text-[#cca666]" />
          <span className="sr-only">Toggle Menu</span>
        </button>
      </SheetTrigger>
      <SheetContent 
        side="left" 
        className="w-full max-w-[320px] border-r border-[#2a2f4d] bg-[#0C0f25]/98 backdrop-blur-xl p-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2a2f4d]">
          <Link 
            href="/" 
            className="group flex items-center space-x-2" 
            onClick={() => setOpen(false)}
          >
            <Sparkles className="h-5 w-5 text-[#cca666] transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-xl font-bold gradient-text">Zylumine</span>
          </Link>
          <button 
            onClick={() => setOpen(false)}
            className="h-8 w-8 rounded-lg bg-[#141833] border border-[#2a2f4d] flex items-center justify-center transition-all duration-300 hover:border-[#cca666]/50"
          >
            <X className="h-4 w-4 text-[#efdfab]/60" />
          </button>
        </div>
        {/* Search */}
        <div className="px-6 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#efdfab]/40" />
            <input
              type="search"
              placeholder="Search collections..."
              className="h-11 w-full rounded-xl bg-[#141833]/80 border border-[#2a2f4d] pl-10 pr-4 text-sm text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  window.location.href = `/products?search=${encodeURIComponent(target.value)}`;
                  setOpen(false);
                }
              }}
            />
          </div>
        </div>
        {/* Main Navigation */}
        <div className="px-4 py-2">
          <div className="space-y-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between px-4 py-4 rounded-xl transition-all duration-300 hover:bg-[#cca666]/10"
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#cca666]/20 to-[#efdfab]/10 flex items-center justify-center transition-all duration-300 group-hover:from-[#cca666]/30 group-hover:to-[#efdfab]/20">
                    <link.icon className="h-5 w-5 text-[#cca666]" />
                  </div>
                  <span className="text-[#efdfab] font-medium transition-colors group-hover:text-[#cca666]">
                    {link.label}
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 text-[#efdfab]/30 transition-all duration-300 group-hover:text-[#cca666] group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
        {/* Divider */}
        <div className="mx-6 my-4 h-px bg-gradient-to-r from-transparent via-[#2a2f4d] to-transparent" />
        {/* Secondary Links */}
        <div className="px-6 space-y-1">
          {secondaryLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-sm text-[#efdfab]/60 transition-all duration-300 hover:text-[#cca666] hover:translate-x-1"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0C0f25] via-[#0C0f25] to-transparent">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#cca666]/10 to-[#efdfab]/5 border border-[#cca666]/20">
            <p className="text-sm text-[#efdfab]/80 mb-3">
              ✨ Get 15% off your first order
            </p>
            <Link
              href="/auth/register"
              onClick={() => setOpen(false)}
              className="block w-full py-3 text-center rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/25"
            >
              Create Account
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
