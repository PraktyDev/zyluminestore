"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { 
  Sparkles, 
  ArrowRight, 
  Star, 
  Truck, 
  Shield, 
  RefreshCw, 
  ChevronLeft, 
  ChevronRight,
  Play,
  Zap,
  Heart,
  ShoppingBag,
  TrendingUp
} from "lucide-react"
import { useCartStore } from "@/store/cart-store"
import { Product } from "@/types"
import { useToast } from "@/hooks/use-toast"
// Featured Products Data
const featuredProducts: (Product & { badge?: string | null; rating: number; originalPrice?: number })[] = [
  {
    id: "featured-1",
    name: "Luxe Velvet Blazer",
    slug: "luxe-velvet-blazer",
    description: "Elegant velvet blazer for a sophisticated look",
    price: 289,
    salePrice: 289,
    originalPrice: 350,
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop"],
    category: "Women",
    gender: "WOMEN",
    isFeatured: true,
    badge: "Bestseller",
    rating: 4.9,
  },
  {
    id: "featured-2",
    name: "Minimalist Wool Coat",
    slug: "minimalist-wool-coat",
    description: "Classic wool coat with minimalist design",
    price: 425,
    images: ["https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500&h=600&fit=crop"],
    category: "Women",
    gender: "WOMEN",
    isFeatured: true,
    isNew: true,
    badge: "New",
    rating: 4.8,
  },
  {
    id: "featured-3",
    name: "Premium Denim Jacket",
    slug: "premium-denim-jacket",
    description: "High-quality denim jacket for everyday wear",
    price: 195,
    images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop"],
    category: "Men",
    gender: "MEN",
    isFeatured: true,
    badge: null,
    rating: 4.7,
  },
  {
    id: "featured-4",
    name: "Silk Evening Dress",
    slug: "silk-evening-dress",
    description: "Luxurious silk evening dress for special occasions",
    price: 520,
    salePrice: 520,
    originalPrice: 650,
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop"],
    category: "Women",
    gender: "WOMEN",
    isFeatured: true,
    badge: "Sale",
    rating: 5.0,
  },
]
// Categories Data
const categories = [
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop",
    itemCount: 5,
    href: "/products?category=women",
  },
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    itemCount: 9,
    href: "/products?category=men",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=500&fit=crop",
    itemCount: 4,
    href: "/products?category=accessories",
  },
  {
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    itemCount: 8,
    href: "/products?category=footwear",
  },
]
// Testimonials Data
const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Fashion Blogger",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    content: "Zylumine's AI recommendations are incredibly accurate. Found my perfect style in minutes!",
    rating: 5,
  },
  {
    id: 2,
    name: "James Chen",
    role: "Creative Director",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    content: "The quality of their pieces is outstanding. My go-to for professional attire.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Model",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    content: "Finally, a brand that understands modern aesthetics. Absolutely love everything!",
    rating: 5,
  },
]
// Hero Slider Images
const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop",
    title: "Redefine Your Style",
    subtitle: "AI-Curated Fashion",
    cta: "Explore Collection",
  },
  {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop",
    title: "New Season Arrivals",
    subtitle: "Spring/Summer 2025",
    cta: "Shop New In",
  },
  {
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=1080&fit=crop",
    title: "Luxury Essentials",
    subtitle: "Timeless Pieces",
    cta: "Discover More",
  },
]
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const { addItem } = useCartStore()
  const { toast } = useToast()

  const handleQuickAdd = (product: Product) => {
    // Add with default size and color for quick add
    addItem(product, "M", "Default")
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  useEffect(() => {
    setIsVisible(true)
    
    // Auto-advance hero slider
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [])
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        {/* Slides */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0C0f25]/90 via-[#0C0f25]/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25] via-transparent to-transparent" />
            </div>
          </div>
        ))}
        {/* Content */}
        <div className="relative z-10 container h-full flex items-center px-4 md:px-6">
          <div className={`max-w-2xl transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30 mb-6">
            <div className="p-0.5 rounded-full bg-[#0C0f25]">
              <Image
                alt='logo'
                src='/z-logo.jpg'
                width={50}
                height={50}
                className="h-4 w-4 rounded-full"
              />
            </div>
            <span className="text-sm text-[#efdfab]">{heroSlides[currentSlide].subtitle}</span>
            </div>
            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">{heroSlides[currentSlide].title}</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 mb-8 max-w-lg">
              Experience the future of fashion with AI-powered recommendations, 
              smart sizing, and a curated collection of premium styles.
            </p>
            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">{heroSlides[currentSlide].cta}</span>
                <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" />
                <span className="absolute inset-0 bg-gradient-to-r from-[#efdfab] to-[#cca666] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10 hover:border-[#cca666]"
              >
                <Play className="h-5 w-5" />
                <span>About Us</span>
              </Link>
            </div>
            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-[#efdfab]/10">
              {/* {[
                { value: "50K+", label: "Happy Customers" },
                { value: "500+", label: "Unique Styles" },
                { value: "4.9", label: "Rating" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-[#efdfab]/50">{stat.label}</div>
                </div>
              ))} */}
            </div>
          </div>
        </div>
        {/* Slide Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <button
            onClick={prevSlide}
            className="h-10 w-10 rounded-full bg-[#0C0f25]/50 border border-[#cca666]/30 flex items-center justify-center text-[#efdfab] transition-all hover:bg-[#cca666]/20 hover:border-[#cca666]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'w-8 bg-[#cca666]' 
                    : 'w-2 bg-[#efdfab]/30 hover:bg-[#efdfab]/50'
                }`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="h-10 w-10 rounded-full bg-[#0C0f25]/50 border border-[#cca666]/30 flex items-center justify-center text-[#efdfab] transition-all hover:bg-[#cca666]/20 hover:border-[#cca666]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 right-8 z-20 hidden md:block">
          <div className="flex flex-col items-center gap-2 text-[#efdfab]/50">
            <span className="text-xs tracking-widest uppercase rotate-90 origin-center translate-y-8">Scroll</span>
            <div className="h-16 w-px bg-gradient-to-b from-[#cca666] to-transparent animate-pulse" />
          </div>
        </div>
      </section>
      {/* Features Bar */}
      <section className="relative py-6 bg-[#141833] border-y border-[#2a2f4d]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
              { icon: RefreshCw, title: "Easy Returns", desc: "30-day return policy" },
              { icon: Shield, title: "Secure Payment", desc: "100% protected" },
              { icon: Zap, title: "AI Styling", desc: "Smart recommendations" },
            ].map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 group"
              >
                <div className="h-12 w-12 rounded-xl bg-[#cca666]/10 border border-[#cca666]/20 flex items-center justify-center transition-all duration-300 group-hover:bg-[#cca666]/20 group-hover:scale-110">
                  <feature.icon className="h-5 w-5 text-[#cca666]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#efdfab] text-sm">{feature.title}</h4>
                  <p className="text-xs text-[#efdfab]/50">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Categories Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                Browse by
              </span>
              <h2 className="text-3xl md:text-4xl font-bold gradient-text">
                Shop Categories
              </h2>
            </div>
            <Link 
              href="/categories"
              className="group inline-flex items-center gap-2 text-[#efdfab]/70 hover:text-[#cca666] transition-colors"
            >
              View All Categories
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          {/* Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mx-auto">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25] via-[#0C0f25]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-xl md:text-2xl font-bold text-[#efdfab] mb-1 transition-transform group-hover:-translate-y-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-[#efdfab]/60">
                    {category.itemCount} items
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[#cca666] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-sm font-medium">Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
                {/* Border Animation */}
                <div className="absolute inset-0 rounded-2xl border-2 border-[#cca666]/0 group-hover:border-[#cca666]/50 transition-colors duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Featured Products Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-[#141833]/50 to-transparent">
        <div className="container mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              Curated for You
            </span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Featured Collection
            </h2>
            <p className="text-[#efdfab]/60 max-w-2xl mx-auto">
              Discover our hand-picked selection of the season's most coveted pieces, 
              chosen by our AI styling experts.
            </p>
          </div>
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group relative"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Product Card */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-500 group-hover:border-[#cca666]/30 group-hover:shadow-xl group-hover:shadow-[#cca666]/10">
                  {/* Image */}
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Badge */}
                  {product.badge && (
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
                      product.badge === 'Sale' 
                        ? 'bg-red-500 text-white' 
                        : product.badge === 'New'
                        ? 'bg-[#cca666] text-[#0C0f25]'
                        : 'bg-[#efdfab] text-[#0C0f25]'
                    }`}>
                      {product.badge}
                    </div>
                  )}
                  {/* Quick Actions */}
                  <div className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300 ${
                    hoveredProduct === product.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}>
                    <button className="h-10 w-10 rounded-full bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] transition-all hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]">
                      <Heart className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleQuickAdd(product)} className="h-10 w-10 rounded-full bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] transition-all hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]">
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                  {/* Add to Cart Button */}
                  <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
                    hoveredProduct === product.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}>
                    <button onClick={() => handleQuickAdd(product)} className="w-full py-3 rounded-xl bg-[#cca666] text-[#0C0f25] font-semibold text-sm transition-all hover:bg-[#efdfab]">
                      Quick Add
                    </button>
                  </div>
                </div>
                {/* Product Info */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#cca666] uppercase tracking-wider">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-[#cca666] text-[#cca666]" />
                      <span className="text-xs text-[#efdfab]/70">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-[#efdfab] group-hover:text-[#cca666] transition-colors">
                    <Link href={`/products/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[#efdfab]">
                      ₦{product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#efdfab]/40 line-through">
                        ₦{product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[#cca666] text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666] hover:text-[#0C0f25]"
            >
              View All Products
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
      {/* AI Feature Banner */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#cca666]/5 rounded-full blur-[150px]" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30">
                <Sparkles className="h-4 w-4 text-[#cca666]" />
                <span className="text-sm text-[#efdfab]">AI-Powered Styling</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                <span className="gradient-text">Your Personal</span>
                <br />
                <span className="text-[#efdfab]">Fashion AI</span>
              </h2>
              <p className="text-lg text-[#efdfab]/60 leading-relaxed">
                Our advanced AI learns your style preferences, body type, and lifestyle 
                to curate perfect outfit recommendations just for you. Say goodbye to 
                fashion uncertainty.
              </p>
              <ul className="space-y-4">
                {[
                  "Smart size recommendations based on your measurements",
                  "Personalized outfit suggestions for any occasion",
                  "Virtual try-on with AR technology",
                  "Style matching with your existing wardrobe",
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#efdfab]/80">
                    <div className="h-6 w-6 rounded-full bg-[#cca666]/20 flex items-center justify-center">
                      <span className="text-[#cca666] text-sm">✓</span>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/ai-stylist"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
              >
                Try AI Stylist
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            {/* Visual */}
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border border-[#2a2f4d] bg-[#1a1f3d]">
                <Image
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=800&fit=crop"
                  alt="AI Fashion"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25] via-transparent to-transparent" />
                
                {/* Floating Cards */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0C0f25]/90 backdrop-blur-xl border border-[#2a2f4d]">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#cca666] to-[#efdfab] flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-[#0C0f25]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#efdfab]">Style Match Found</h4>
                      <p className="text-sm text-[#efdfab]/60">98% compatibility with your preferences</p>
                    </div>
                    <TrendingUp className="h-6 w-6 text-green-400" />
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-2xl bg-gradient-to-br from-[#cca666]/20 to-[#efdfab]/10 border border-[#cca666]/20 animate-float" />
              <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-xl bg-gradient-to-br from-[#efdfab]/20 to-[#cca666]/10 border border-[#efdfab]/20 animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-[#141833]/50">
        <div className="container mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">
              Loved by Thousands
            </h2>
          </div>
          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-500 hover:border-[#cca666]/30 hover:shadow-xl hover:shadow-[#cca666]/5"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#cca666] text-[#cca666]" />
                  ))}
                </div>
                {/* Content */}
                <p className="text-[#efdfab]/80 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-[#cca666]/30">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#efdfab]">{testimonial.name}</h4>
                    <p className="text-sm text-[#efdfab]/50">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Newsletter Section */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#cca666]/10 via-[#0C0f25] to-[#efdfab]/10" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#cca666]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#efdfab]/5 rounded-full blur-[150px]" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="max-w-2xl mx-auto text-center">
            <Image
              alt='logo'
              src='/z-logo.jpg'
              width={50}
              height={50}
              className="h-10 w-10 text-[#cca666] mx-auto mb-6"
            />
            {/* <Sparkles className="h-10 w-10 text-[#cca666] mx-auto mb-6" /> */}
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Join the Zylumine Family
            </h2>
            <p className="text-lg text-[#efdfab]/60 mb-8">
              Subscribe to get exclusive access to new collections, special offers, 
              and AI-powered style tips delivered to your inbox.
            </p>
            {/* Form */}
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-14 px-6 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
              />
              <button
                type="submit"
                className="h-14 px-8 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
            <p className="text-sm text-[#efdfab]/40 mt-4">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
      {/* Instagram Feed Preview */}
      <section className="py-20 md:py-28 border-t border-[#2a2f4d]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              @zylumine
            </span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">
              Follow Our Journey
            </h2>
          </div>
          {/* Instagram Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=300&h=300&fit=crop",
            ].map((img, index) => (
              <a
                key={index}
                href="https://instagram.com/zylumine"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-xl overflow-hidden"
              >
                <Image
                  src={img}
                  alt={`Instagram post ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#0C0f25]/0 group-hover:bg-[#0C0f25]/60 transition-all duration-300 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-[#efdfab] opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-0 group-hover:scale-100" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
