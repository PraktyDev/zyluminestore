"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Sparkles, 
  ArrowRight, 
  Truck,
  Clock,
  Globe,
  Package,
  RotateCcw,
  Shield,
  MapPin,
  Calculator,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Info,
  Plane,
  Ship,
  Zap,
  Gift,
  CreditCard,
  HelpCircle,
  ArrowUp,
  Timer,
  BadgeCheck,
  XCircle,
  RefreshCw
} from "lucide-react"
// Shipping Options
const shippingOptions = [
  {
    id: "standard",
    name: "Standard Shipping",
    icon: Truck,
    price: "Free",
    priceNote: "Orders over $100",
    paidPrice: "$7.99",
    duration: "5-7 Business Days",
    description: "Our most economical option for non-urgent deliveries.",
    features: ["Full tracking available", "Signature on delivery", "Carbon neutral"],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: "express",
    name: "Express Shipping",
    icon: Zap,
    price: "$14.99",
    priceNote: "All orders",
    duration: "2-3 Business Days",
    description: "Fast delivery for when you need your items quickly.",
    features: ["Priority handling", "Full tracking", "Guaranteed delivery date"],
    popular: true,
    color: "from-[#cca666]/20 to-[#efdfab]/20"
  },
  {
    id: "overnight",
    name: "Overnight Shipping",
    icon: Plane,
    price: "$29.99",
    priceNote: "Order by 2PM EST",
    duration: "Next Business Day",
    description: "Get your order delivered by tomorrow.",
    features: ["Same-day processing", "Priority air freight", "Morning delivery option"],
    color: "from-purple-500/20 to-pink-500/20"
  }
]
// International Shipping Zones
const internationalZones = [
  {
    zone: "Zone 1",
    regions: "Canada, Mexico",
    standard: "$15.99",
    express: "$34.99",
    duration: "7-10 days"
  },
  {
    zone: "Zone 2",
    regions: "Europe, UK, Australia",
    standard: "$24.99",
    express: "$49.99",
    duration: "10-14 days"
  },
  {
    zone: "Zone 3",
    regions: "Asia, Middle East",
    standard: "$29.99",
    express: "$59.99",
    duration: "12-18 days"
  },
  {
    zone: "Zone 4",
    regions: "Africa, South America",
    standard: "$34.99",
    express: "$69.99",
    duration: "14-21 days"
  }
]
// Return Policy Steps
const returnSteps = [
  {
    step: 1,
    title: "Initiate Return",
    description: "Log into your account and go to Order History. Select the item you wish to return.",
    icon: Package
  },
  {
    step: 2,
    title: "Print Label",
    description: "Download and print your prepaid return shipping label. It's free for US orders.",
    icon: Truck
  },
  {
    step: 3,
    title: "Pack & Ship",
    description: "Pack items securely in original packaging. Drop off at any carrier location.",
    icon: Gift
  },
  {
    step: 4,
    title: "Get Refund",
    description: "Once received and inspected, refund is processed within 5-7 business days.",
    icon: CreditCard
  }
]
// FAQ Items
const faqItems = [
  {
    question: "How do I track my order?",
    answer: "Once your order ships, you'll receive an email with a tracking number. You can also track your order in your account dashboard under 'Order History'. We provide real-time updates from pickup to delivery.",
    icon: MapPin
  },
  {
    question: "Can I change my shipping address after ordering?",
    answer: "You can modify your shipping address within 1 hour of placing your order. After that, please contact our customer service team immediately. Once an order has shipped, the address cannot be changed.",
    icon: Clock
  },
  {
    question: "What items cannot be returned?",
    answer: "Final sale items, intimates, swimwear, pierced jewelry, and personalized/customized items cannot be returned. Items must be unworn, unwashed, and have all original tags attached.",
    icon: XCircle
  },
  {
    question: "How long do I have to return an item?",
    answer: "You have 30 days from the delivery date to initiate a return. Items must be in original condition with tags attached. Holiday purchases (Nov 1 - Dec 31) can be returned until January 31.",
    icon: Timer
  },
  {
    question: "Do you offer exchanges?",
    answer: "Yes! We offer free exchanges for different sizes or colors. Simply initiate a return and select 'Exchange' as your reason. Your new item will ship as soon as we receive your return.",
    icon: RefreshCw
  },
  {
    question: "What about duties and taxes for international orders?",
    answer: "International orders may be subject to import duties, taxes, and customs fees. These charges are the responsibility of the recipient and vary by country. We recommend checking with your local customs office.",
    icon: Globe
  }
]
// Shipping Calculator Countries
const countries = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "UK", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "JP", name: "Japan" },
  { code: "other", name: "Other Countries" }
]
export default function ShippingPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<"shipping" | "returns">("shipping")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState("US")
  const [orderValue, setOrderValue] = useState("")
  const [calculatedShipping, setCalculatedShipping] = useState<null | { standard: string; express: string; duration: string }>(null)
  const [hoveredOption, setHoveredOption] = useState<string | null>(null)
  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  const calculateShipping = () => {
    const value = parseFloat(orderValue) || 0
    
    if (selectedCountry === "US") {
      setCalculatedShipping({
        standard: value >= 100 ? "Free" : "$7.99",
        express: "$14.99",
        duration: "2-7 business days"
      })
    } else if (selectedCountry === "CA") {
      setCalculatedShipping({
        standard: "$15.99",
        express: "$34.99",
        duration: "7-10 business days"
      })
    } else if (["UK", "AU", "DE", "FR"].includes(selectedCountry)) {
      setCalculatedShipping({
        standard: "$24.99",
        express: "$49.99",
        duration: "10-14 business days"
      })
    } else if (selectedCountry === "JP") {
      setCalculatedShipping({
        standard: "$29.99",
        express: "$59.99",
        duration: "12-18 business days"
      })
    } else {
      setCalculatedShipping({
        standard: "$34.99",
        express: "$69.99",
        duration: "14-21 business days"
      })
    }
  }
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0C0f25] via-[#141833] to-[#0C0f25]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#cca666]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#efdfab]/5 rounded-full blur-[120px]" />
        </div>
        {/* Animated Delivery Icon */}
        <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden xl:block opacity-10">
          <Truck className="h-64 w-64 text-[#cca666]" />
        </div>
        {/* Content */}
        <div className="container relative z-10 px-4 md:px-6">
          <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30 mb-6">
              <Truck className="h-4 w-4 text-[#cca666]" />
              <span className="text-sm text-[#efdfab]">Fast & Reliable Delivery</span>
            </div>
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Shipping & Returns</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 mb-8 max-w-2xl mx-auto">
              Free shipping on orders over $100. Easy 30-day returns. We deliver to 50+ countries worldwide.
            </p>
            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[
                { icon: Truck, value: "Free", label: "Shipping $100+" },
                { icon: Globe, value: "50+", label: "Countries" },
                { icon: RotateCcw, value: "30", label: "Day Returns" },
                { icon: Shield, value: "100%", label: "Secure" }
              ].map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#cca666]/20 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-[#cca666]" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-xs text-[#efdfab]/50">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Tab Navigation */}
      <section className="sticky top-20 z-30 bg-[#0C0f25]/95 backdrop-blur-xl border-y border-[#2a2f4d]">
        <div className="container px-4 md:px-6">
          <div className="flex justify-center">
            <div className="inline-flex p-1 my-4 rounded-xl bg-[#141833]">
              {[
                { id: "shipping", label: "Shipping Information", icon: Truck },
                { id: "returns", label: "Returns & Exchanges", icon: RotateCcw }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "shipping" | "returns")}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25]'
                      : 'text-[#efdfab]/60 hover:text-[#efdfab]'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Shipping Content */}
      {activeTab === "shipping" && (
        <>
          {/* Domestic Shipping Options */}
          <section className="py-16 md:py-24">
            <div className="container px-4 md:px-6">
              <div className="text-center mb-12">
                <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                  Domestic Shipping
                </span>
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  US Shipping Options
                </h2>
                <p className="text-[#efdfab]/60 max-w-2xl mx-auto">
                  Choose the shipping speed that works best for you. All orders are processed within 24 hours.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {shippingOptions.map((option, index) => (
                  <div
                    key={option.id}
                    className={`group relative p-6 rounded-2xl bg-[#1a1f3d] border transition-all duration-500 ${
                      hoveredOption === option.id || option.popular
                        ? 'border-[#cca666]/50 shadow-xl shadow-[#cca666]/10 scale-105'
                        : 'border-[#2a2f4d] hover:border-[#cca666]/30'
                    }`}
                    onMouseEnter={() => setHoveredOption(option.id)}
                    onMouseLeave={() => setHoveredOption(null)}
                  >
                    {/* Popular Badge */}
                    {option.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] text-xs font-semibold">
                        Most Popular
                      </div>
                    )}
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="h-14 w-14 rounded-xl bg-[#cca666]/10 border border-[#cca666]/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#cca666]/20">
                        <option.icon className="h-7 w-7 text-[#cca666]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#efdfab] mb-2">{option.name}</h3>
                      
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-bold gradient-text">{option.price}</span>
                        {option.paidPrice && (
                          <span className="text-sm text-[#efdfab]/40">/ {option.paidPrice} under $100</span>
                        )}
                      </div>
                      <p className="text-sm text-[#cca666] mb-3">{option.priceNote}</p>
                      <div className="flex items-center gap-2 mb-4 text-[#efdfab]/80">
                        <Clock className="h-4 w-4 text-[#cca666]" />
                        <span className="font-medium">{option.duration}</span>
                      </div>
                      <p className="text-sm text-[#efdfab]/60 mb-4">{option.description}</p>
                      <ul className="space-y-2">
                        {option.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center gap-2 text-sm text-[#efdfab]/70">
                            <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              {/* Free Shipping Banner */}
              <div className="mt-12 max-w-3xl mx-auto">
                <div className="p-6 rounded-2xl bg-gradient-to-r from-[#cca666]/10 via-[#1a1f3d] to-[#efdfab]/10 border border-[#cca666]/20">
                  <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
                    <div className="h-16 w-16 rounded-2xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                      <Gift className="h-8 w-8 text-[#cca666]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#efdfab] mb-1">Free Shipping on Orders $100+</h3>
                      <p className="text-[#efdfab]/60">
                        Spend $100 or more and enjoy free standard shipping on all US orders. No code needed!
                      </p>
                    </div>
                    <Link
                      href="/products"
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 whitespace-nowrap"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* International Shipping */}
          <section className="py-16 md:py-24 bg-gradient-to-b from-[#141833]/50 to-transparent">
            <div className="container px-4 md:px-6">
              <div className="text-center mb-12">
                <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                  Worldwide Delivery
                </span>
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  International Shipping
                </h2>
                <p className="text-[#efdfab]/60 max-w-2xl mx-auto">
                  We ship to over 50 countries. Rates and delivery times vary by destination.
                </p>
              </div>
              {/* Shipping Zones Table */}
              <div className="max-w-4xl mx-auto">
                <div className="rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] overflow-hidden">
                  {/* Table Header */}
                  <div className="grid grid-cols-5 gap-4 p-4 bg-[#141833] border-b border-[#2a2f4d] text-sm font-semibold text-[#efdfab]">
                    <div>Zone</div>
                    <div>Regions</div>
                    <div className="text-center">Standard</div>
                    <div className="text-center">Express</div>
                    <div className="text-center">Est. Time</div>
                  </div>
                  {/* Table Rows */}
                  {internationalZones.map((zone, index) => (
                    <div 
                      key={index}
                      className={`grid grid-cols-5 gap-4 p-4 text-sm transition-colors hover:bg-[#cca666]/5 ${
                        index !== internationalZones.length - 1 ? 'border-b border-[#2a2f4d]' : ''
                      }`}
                    >
                      <div className="font-medium text-[#cca666]">{zone.zone}</div>
                      <div className="text-[#efdfab]/80">{zone.regions}</div>
                      <div className="text-center text-[#efdfab]">{zone.standard}</div>
                      <div className="text-center text-[#efdfab]">{zone.express}</div>
                      <div className="text-center text-[#efdfab]/60">{zone.duration}</div>
                    </div>
                  ))}
                </div>
                {/* Customs Notice */}
                <div className="mt-6 p-4 rounded-xl bg-[#1a1f3d]/50 border border-[#2a2f4d] flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-[#cca666] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-[#efdfab] mb-1">Customs & Import Duties</h4>
                    <p className="text-sm text-[#efdfab]/60">
                      International orders may be subject to customs duties, taxes, and fees. These charges are the 
                      responsibility of the recipient and are not included in the shipping cost. Please check with 
                      your local customs office for more information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Shipping Calculator */}
          <section className="py-16 md:py-24">
            <div className="container px-4 md:px-6">
              <div className="max-w-2xl mx-auto">
                <div className="p-8 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-xl bg-[#cca666]/20 flex items-center justify-center">
                      <Calculator className="h-6 w-6 text-[#cca666]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#efdfab]">Shipping Calculator</h3>
                      <p className="text-sm text-[#efdfab]/60">Estimate your shipping cost</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#efdfab]">Destination Country</label>
                      <div className="relative">
                        <select
                          value={selectedCountry}
                          onChange={(e) => setSelectedCountry(e.target.value)}
                          className="w-full h-12 px-4 pr-10 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20 appearance-none cursor-pointer"
                        >
                          {countries.map((country) => (
                            <option key={country.code} value={country.code} className="bg-[#141833]">
                              {country.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#efdfab]/50 pointer-events-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#efdfab]">Order Value (USD)</label>
                      <input
                        type="number"
                        value={orderValue}
                        onChange={(e) => setOrderValue(e.target.value)}
                        placeholder="Enter amount"
                        className="w-full h-12 px-4 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                      />
                    </div>
                  </div>
                  <button
                    onClick={calculateShipping}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
                  >
                    Calculate Shipping
                  </button>
                  {/* Results */}
                  {calculatedShipping && (
                    <div className="mt-6 p-4 rounded-xl bg-[#141833] border border-[#cca666]/20 animate-fade-in">
                      <h4 className="font-medium text-[#efdfab] mb-3">Estimated Shipping Costs:</h4>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-3 rounded-lg bg-[#0C0f25]">
                          <div className="text-sm text-[#efdfab]/60 mb-1">Standard Shipping</div>
                          <div className="text-xl font-bold gradient-text">{calculatedShipping.standard}</div>
                        </div>
                        <div className="p-3 rounded-lg bg-[#0C0f25]">
                          <div className="text-sm text-[#efdfab]/60 mb-1">Express Shipping</div>
                          <div className="text-xl font-bold gradient-text">{calculatedShipping.express}</div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-sm text-[#efdfab]/60">
                        <Clock className="h-4 w-4 text-[#cca666]" />
                        Estimated delivery: {calculatedShipping.duration}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
          {/* Order Tracking */}
          <section className="py-16 md:py-24 bg-gradient-to-b from-transparent to-[#141833]/50">
            <div className="container px-4 md:px-6">
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                      Real-Time Updates
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                      Track Your Order
                    </h2>
                    <p className="text-[#efdfab]/60 mb-6">
                      Stay informed every step of the way with our real-time order tracking. 
                      Get notifications when your package is picked up, in transit, and delivered.
                    </p>
                    <ul className="space-y-3 mb-6">
                      {[
                        "Real-time GPS tracking",
                        "Email & SMS notifications",
                        "Estimated delivery updates",
                        "Delivery photo confirmation"
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center gap-3 text-[#efdfab]/80">
                          <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/tracking"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
                    >
                      <MapPin className="h-5 w-5" />
                      Track Your Order
                    </Link>
                  </div>
                  {/* Tracking Visual */}
                  <div className="p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                    <div className="space-y-4">
                      {[
                        { status: "Order Placed", time: "Jan 15, 9:30 AM", completed: true },
                        { status: "Processing", time: "Jan 15, 11:00 AM", completed: true },
                        { status: "Shipped", time: "Jan 15, 4:45 PM", completed: true },
                        { status: "In Transit", time: "Jan 16, 8:00 AM", completed: true, current: true },
                        { status: "Out for Delivery", time: "Expected", completed: false },
                        { status: "Delivered", time: "Expected Jan 17", completed: false }
                      ].map((step, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="flex flex-col items-center">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              step.completed 
                                ? step.current 
                                  ? 'bg-[#cca666] animate-pulse' 
                                  : 'bg-green-500'
                                : 'bg-[#2a2f4d]'
                            }`}>
                              {step.completed ? (
                                <CheckCircle className="h-4 w-4 text-[#0C0f25]" />
                              ) : (
                                <div className="h-2 w-2 rounded-full bg-[#efdfab]/30" />
                              )}
                            </div>
                            {index < 5 && (
                              <div className={`w-0.5 h-8 ${
                                step.completed ? 'bg-green-500' : 'bg-[#2a2f4d]'
                              }`} />
                            )}
                          </div>
                          <div className="flex-1 pb-2">
                            <div className={`font-medium ${
                              step.current ? 'text-[#cca666]' : step.completed ? 'text-[#efdfab]' : 'text-[#efdfab]/40'
                            }`}>
                              {step.status}
                            </div>
                            <div className="text-sm text-[#efdfab]/50">{step.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      {/* Returns Content */}
      {activeTab === "returns" && (
        <>
          {/* Return Policy Overview */}
          <section className="py-16 md:py-24">
            <div className="container px-4 md:px-6">
              <div className="text-center mb-12">
                <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                  Hassle-Free Returns
                </span>
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  Our Return Policy
                </h2>
                <p className="text-[#efdfab]/60 max-w-2xl mx-auto">
                  Not completely satisfied? No problem. We offer easy returns within 30 days of delivery.
                </p>
              </div>
              {/* Policy Highlights */}
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
                {[
                  { icon: Timer, title: "30-Day Returns", desc: "Return any item within 30 days of delivery" },
                  { icon: Truck, title: "Free US Returns", desc: "Prepaid shipping labels for US customers" },
                  { icon: RefreshCw, title: "Free Exchanges", desc: "Exchange for a different size or color" }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="group p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] text-center transition-all duration-300 hover:border-[#cca666]/30 hover:shadow-lg hover:shadow-[#cca666]/5"
                  >
                    <div className="h-14 w-14 rounded-xl bg-[#cca666]/10 flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#cca666]/20">
                      <item.icon className="h-7 w-7 text-[#cca666]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#efdfab] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#efdfab]/60">{item.desc}</p>
                  </div>
                ))}
              </div>
              {/* Return Steps */}
              <div className="max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-[#efdfab] text-center mb-8">How to Return an Item</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  {returnSteps.map((step, index) => (
                    <div key={index} className="relative">
                      {/* Connector Line */}
                      {index < returnSteps.length - 1 && (
                        <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#cca666] to-[#cca666]/20" />
                      )}
                      
                      <div className="relative z-10 text-center">
                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[#cca666]/20 to-[#efdfab]/10 border border-[#cca666]/20 flex items-center justify-center mx-auto mb-4">
                          <step.icon className="h-8 w-8 text-[#cca666]" />
                          <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-[#cca666] text-[#0C0f25] text-sm font-bold flex items-center justify-center">
                            {step.step}
                          </span>
                        </div>
                        <h4 className="font-semibold text-[#efdfab] mb-2">{step.title}</h4>
                        <p className="text-sm text-[#efdfab]/60">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          {/* Return Conditions */}
          <section className="py-16 md:py-24 bg-gradient-to-b from-[#141833]/50 to-transparent">
            <div className="container px-4 md:px-6">
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Eligible Items */}
                  <div className="p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      </div>
                      <h3 className="text-lg font-bold text-[#efdfab]">Eligible for Return</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Items in original, unworn condition",
                        "All original tags still attached",
                        "Original packaging included",
                        "Returned within 30 days of delivery",
                        "Proof of purchase provided"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-[#efdfab]/70">
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Non-Eligible Items */}
                  <div className="p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                        <XCircle className="h-5 w-5 text-red-400" />
                      </div>
                      <h3 className="text-lg font-bold text-[#efdfab]">Not Eligible for Return</h3>
                    </div>
                    <ul className="space-y-3">
                      {[
                        "Final sale items",
                        "Intimates and swimwear",
                        "Pierced jewelry",
                        "Personalized or customized items",
                        "Items worn, washed, or altered",
                        "Items without original tags"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-[#efdfab]/70">
                          <XCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* Refund Info */}
                <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#cca666]/10 via-[#1a1f3d] to-[#efdfab]/10 border border-[#cca666]/20">
                  <div className="flex flex-col md:flex-row items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                      <CreditCard className="h-6 w-6 text-[#cca666]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#efdfab] mb-2">Refund Processing</h3>
                      <p className="text-[#efdfab]/60 text-sm leading-relaxed">
                        Once we receive your return, please allow 5-7 business days for inspection and processing. 
                        Refunds will be issued to the original payment method. Credit card refunds may take an 
                        additional 3-5 business days to appear on your statement. Shipping costs are non-refundable 
                        unless the return is due to our error.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Exchange Info */}
          <section className="py-16 md:py-24">
            <div className="container px-4 md:px-6">
              <div className="max-w-3xl mx-auto text-center">
                <div className="h-16 w-16 rounded-2xl bg-[#cca666]/20 flex items-center justify-center mx-auto mb-6">
                  <RefreshCw className="h-8 w-8 text-[#cca666]" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  Prefer an Exchange?
                </h2>
                <p className="text-[#efdfab]/60 mb-8 max-w-xl mx-auto">
                  Need a different size or want to try a different color? We offer free exchanges 
                  for US customers. Your new item will ship as soon as we receive your return.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/account/orders"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
                  >
                    Start an Exchange
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10 hover:border-[#cca666]"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#141833]/50 to-[#0C0f25]">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
                  expandedFaq === index 
                    ? 'bg-[#1a1f3d] border-[#cca666]/30 shadow-lg shadow-[#cca666]/5' 
                    : 'bg-[#1a1f3d]/50 border-[#2a2f4d] hover:border-[#cca666]/20'
                }`}
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full flex items-center gap-4 p-5 text-left"
                >
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    expandedFaq === index 
                      ? 'bg-[#cca666]/20' 
                      : 'bg-[#141833]'
                  }`}>
                    <item.icon className={`h-5 w-5 transition-colors duration-300 ${
                      expandedFaq === index ? 'text-[#cca666]' : 'text-[#efdfab]/50'
                    }`} />
                  </div>
                  <span className={`flex-1 font-medium transition-colors duration-300 ${
                    expandedFaq === index ? 'text-[#efdfab]' : 'text-[#efdfab]/80'
                  }`}>
                    {item.question}
                  </span>
                  <ChevronDown className={`h-5 w-5 text-[#cca666] transition-transform duration-300 ${
                    expandedFaq === index ? 'rotate-180' : ''
                  }`} />
                </button>
                
                <div className={`overflow-hidden transition-all duration-500 ${
                  expandedFaq === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-5 pb-5 pl-[4.5rem]">
                    <p className="text-[#efdfab]/60 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-[#cca666] hover:text-[#efdfab] transition-colors"
            >
              <HelpCircle className="h-4 w-4" />
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="h-12 w-12 text-[#cca666] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Need More Help?
            </h2>
            <p className="text-lg text-[#efdfab]/60 mb-8">
              Our customer support team is here to help with any questions about shipping or returns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
              >
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10 hover:border-[#cca666]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 h-12 w-12 rounded-full bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] flex items-center justify-center shadow-lg shadow-[#cca666]/30 transition-all duration-300 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  )
}
