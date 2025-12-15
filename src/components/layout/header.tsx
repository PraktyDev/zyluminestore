"use client"
import Link from 'next/link'
import { ShoppingCart, Search, User, Sparkles } from 'lucide-react'
import { MobileNav } from "@/components/layout/mobile-nav"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from 'react'
import Image from 'next/image'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0C0f25]/90 backdrop-blur-xl border-b border-[#cca666]/20 shadow-lg shadow-[#cca666]/5' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center px-4 md:px-6">
        {/* Mobile Menu */}
        <MobileNav />
        <div className="mr-4 flex items-center">
          {/* Logo */}
          <Link href="/" className="group mr-8 flex items-center space-x-2">
            <div className="relative">
              <Image
                alt='logo'
                src='/z-logo.jpg'
                width={50}
                height={50}
                className="h-7 w-7 rounded-full text-[#cca666] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
              />
              <div className="absolute inset-0 bg-[#cca666] blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            </div>
            <span className="text-2xl font-bold tracking-tight gradient-text transition-all duration-300 group-hover:tracking-wider">
              Zylumine
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-1 text-sm font-medium md:flex">
            {[
              { href: '/products', label: 'Shop' },
              { href: '/categories', label: 'Categories' },
              { href: '/new-arrivals', label: 'New Arrivals' },
            ].map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                className="relative px-4 py-2 text-[#efdfab]/70 transition-all duration-300 hover:text-[#efdfab] group"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute inset-0 rounded-lg bg-[#cca666]/0 group-hover:bg-[#cca666]/10 transition-all duration-300" />
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-[#cca666] to-[#efdfab] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-3">
          {/* Search Input */}
          <div className="relative hidden md:block">
            <div 
              className={`relative transition-all duration-500 ${
                searchFocused ? 'w-[350px]' : 'w-[250px]'
              }`}
            >
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-300 ${
                searchFocused ? 'text-[#cca666]' : 'text-[#efdfab]/40'
              }`} />
              <input
                type="search"
                placeholder="Search collections..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={`h-11 w-full rounded-xl bg-[#141833]/80 border px-4 pl-11 text-sm text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none ${
                  searchFocused 
                    ? 'border-[#cca666] ring-2 ring-[#cca666]/20 shadow-lg shadow-[#cca666]/10' 
                    : 'border-[#2a2f4d] hover:border-[#cca666]/30'
                }`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const target = e.target as HTMLInputElement;
                    window.location.href = `/products?search=${encodeURIComponent(target.value)}`;
                  }
                }}
              />
              {searchFocused && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#efdfab]/30 bg-[#2a2f4d] px-2 py-0.5 rounded">
                  ⏎
                </div>
              )}
            </div>
          </div>
          {/* Action Buttons */}
          <nav className="flex items-center space-x-1">
            {/* Mobile Search */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden h-11 w-11 rounded-xl text-[#efdfab]/70 hover:text-[#efdfab] hover:bg-[#cca666]/10 transition-all duration-300"
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            {/* Cart */}
            <CartDrawer />
            
            {/* Account */}
            <Link href="/account">
              <Button 
                variant="ghost" 
                size="icon"
                className="group relative h-11 w-11 rounded-xl text-[#efdfab]/70 hover:text-[#efdfab] hover:bg-[#cca666]/10 transition-all duration-300 overflow-hidden"
              >
                <User className="h-5 w-5 relative z-10 transition-transform duration-300 group-hover:scale-110" />
                <span className="sr-only">Account</span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#cca666]/0 via-[#cca666]/10 to-[#cca666]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}