"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Search, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock,
  MapPin,
  Box,
  ArrowRight,
  Sparkles,
  Mail,
  Hash,
  AlertCircle,
  Home,
  Plane,
  PackageCheck,
  RefreshCw,
  ChevronRight,
  Calendar,
  ShoppingBag,
  HelpCircle,
  Phone,
  MessageSquare
} from "lucide-react"
import Image from "next/image"
// Sample tracking statuses for demo
const trackingStatuses = {
  processing: {
    status: "Processing",
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/20",
    borderColor: "border-yellow-400/50"
  },
  shipped: {
    status: "Shipped",
    color: "text-blue-400",
    bgColor: "bg-blue-400/20",
    borderColor: "border-blue-400/50"
  },
  inTransit: {
    status: "In Transit",
    color: "text-[#cca666]",
    bgColor: "bg-[#cca666]/20",
    borderColor: "border-[#cca666]/50"
  },
  outForDelivery: {
    status: "Out for Delivery",
    color: "text-purple-400",
    bgColor: "bg-purple-400/20",
    borderColor: "border-purple-400/50"
  },
  delivered: {
    status: "Delivered",
    color: "text-green-400",
    bgColor: "bg-green-400/20",
    borderColor: "border-green-400/50"
  }
}
export default function TrackingPage() {
  const [orderId, setOrderId] = useState("")
  const [email, setEmail] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [trackingResult, setTrackingResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeEvent, setActiveEvent] = useState<number | null>(null)
  useEffect(() => {
    setIsVisible(true)
  }, [])
  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setError(null)
    setTrackingResult(null)
    
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false)
      
      // Simulate error for invalid order
      if (orderId.toLowerCase() === "invalid") {
        setError("Order not found. Please check your order ID and try again.")
        return
      }
      setTrackingResult({
        id: orderId || "ZYL-2024-78542",
        status: trackingStatuses.inTransit,
        estimatedDelivery: "January 18, 2025",
        carrier: "FedEx Express",
        trackingNumber: "794644790323",
        shippingAddress: {
          name: "John Doe",
          address: "123 Fashion Ave, Apt 4B",
          city: "New York, NY 10001"
        },
        items: [
          { name: "Luxe Velvet Blazer", size: "M", color: "Burgundy", qty: 1, price: 289 },
          { name: "Silk Evening Dress", size: "S", color: "Gold", qty: 1, price: 520 }
        ],
        events: [
          { 
            date: "Jan 15, 2025", 
            time: "9:30 AM",
            status: "Order Placed", 
            description: "Your order has been confirmed",
            location: "Online",
            icon: ShoppingBag,
            completed: true 
          },
          { 
            date: "Jan 15, 2025", 
            time: "2:45 PM",
            status: "Payment Confirmed", 
            description: "Payment successfully processed",
            location: "Online",
            icon: CheckCircle,
            completed: true 
          },
          { 
            date: "Jan 16, 2025", 
            time: "10:00 AM",
            status: "Processing", 
            description: "Your order is being prepared",
            location: "Zylumine Warehouse, NJ",
            icon: Box,
            completed: true 
          },
          { 
            date: "Jan 16, 2025", 
            time: "6:30 PM",
            status: "Shipped", 
            description: "Package handed to carrier",
            location: "Newark, NJ",
            icon: Package,
            completed: true 
          },
          { 
            date: "Jan 17, 2025", 
            time: "8:15 AM",
            status: "In Transit", 
            description: "Package is on the way",
            location: "Philadelphia, PA",
            icon: Truck,
            completed: true,
            current: true
          },
          { 
            date: "Jan 18, 2025", 
            time: "Expected",
            status: "Out for Delivery", 
            description: "Package will be delivered today",
            location: "New York, NY",
            icon: MapPin,
            completed: false 
          },
          { 
            date: "Jan 18, 2025", 
            time: "Expected",
            status: "Delivered", 
            description: "Package delivered",
            location: "New York, NY",
            icon: Home,
            completed: false 
          },
        ]
      })
    }, 2000)
  }
  const resetTracking = () => {
    setTrackingResult(null)
    setOrderId("")
    setEmail("")
    setError(null)
  }
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0C0f25] via-[#141833] to-[#0C0f25]" />
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#cca666]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#efdfab]/5 rounded-full blur-[120px]" />
        </div>
        {/* Animated Package Icon */}
        <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden xl:block opacity-5">
          <Package className="h-72 w-72 text-[#cca666]" />
        </div>
        {/* Content */}
        <div className="container mx-auto relative z-10 px-4 md:px-6">
          <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30 mb-6">
              <MapPin className="h-4 w-4 text-[#cca666]" />
              <span className="text-sm text-[#efdfab]">Real-Time Tracking</span>
            </div>
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Track Your Order</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 max-w-2xl mx-auto">
              Enter your order details below to get real-time updates on your package location and estimated delivery time.
            </p>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-12 md:py-16 -mt-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {!trackingResult ? (
              /* Tracking Form */
              <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="p-8 md:p-10 rounded-3xl bg-[#1a1f3d] border border-[#2a2f4d] shadow-xl shadow-[#cca666]/5">
                  {/* Form Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#cca666]/20 to-[#efdfab]/10 border border-[#cca666]/20 flex items-center justify-center">
                      <Search className="h-7 w-7 text-[#cca666]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-[#efdfab]">Find Your Package</h2>
                      <p className="text-[#efdfab]/60">Enter your order information below</p>
                    </div>
                  </div>
                  {/* Error Message */}
                  {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 animate-fade-in">
                      <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-red-400">Order Not Found</p>
                        <p className="text-sm text-red-400/70">{error}</p>
                      </div>
                    </div>
                  )}
                  {/* Form */}
                  <form onSubmit={handleTrack} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Order ID */}
                      <div className="space-y-2">
                        <label htmlFor="order-id" className="text-sm font-medium text-[#efdfab] flex items-center gap-2">
                          <Hash className="h-4 w-4 text-[#cca666]" />
                          Order ID <span className="text-[#cca666]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="order-id"
                            type="text"
                            placeholder="ZYL-2024-XXXXX"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            required
                            className="w-full h-14 px-5 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                          />
                        </div>
                        <p className="text-xs text-[#efdfab]/40">Found in your confirmation email</p>
                      </div>
                      {/* Email */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-[#efdfab] flex items-center gap-2">
                          <Mail className="h-4 w-4 text-[#cca666]" />
                          Email Address <span className="text-[#cca666]">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full h-14 px-5 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                          />
                        </div>
                        <p className="text-xs text-[#efdfab]/40">Email used when placing order</p>
                      </div>
                    </div>
                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSearching}
                      className="group relative w-full h-14 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        {isSearching ? (
                          <>
                            <div className="h-5 w-5 border-2 border-[#0C0f25]/30 border-t-[#0C0f25] rounded-full animate-spin" />
                            <span>Searching...</span>
                          </>
                        ) : (
                          <>
                            <Search className="h-5 w-5" />
                            <span>Track My Order</span>
                          </>
                        )}
                      </span>
                      <span className="absolute inset-0 bg-gradient-to-r from-[#efdfab] to-[#cca666] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                    </button>
                  </form>
                  {/* Divider */}
                  <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[#2a2f4d]" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-4 bg-[#1a1f3d] text-sm text-[#efdfab]/40">or</span>
                    </div>
                  </div>
                  {/* Alternative Options */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Link
                      href="/account"
                      className="group flex items-center justify-center gap-3 p-4 rounded-xl bg-[#141833] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/50 hover:bg-[#cca666]/5"
                    >
                      <ShoppingBag className="h-5 w-5 text-[#cca666]" />
                      <span className="text-[#efdfab]/80 group-hover:text-[#efdfab]">View All Orders</span>
                      <ChevronRight className="h-4 w-4 text-[#efdfab]/40 group-hover:text-[#cca666] group-hover:translate-x-1 transition-all" />
                    </Link>
                    <Link
                      href="/contact"
                      className="group flex items-center justify-center gap-3 p-4 rounded-xl bg-[#141833] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/50 hover:bg-[#cca666]/5"
                    >
                      <MessageSquare className="h-5 w-5 text-[#cca666]" />
                      <span className="text-[#efdfab]/80 group-hover:text-[#efdfab]">Contact Support</span>
                      <ChevronRight className="h-4 w-4 text-[#efdfab]/40 group-hover:text-[#cca666] group-hover:translate-x-1 transition-all" />
                    </Link>
                  </div>
                </div>
                {/* Help Cards */}
                <div className="grid sm:grid-cols-3 gap-4 mt-8">
                  {[
                    { icon: Mail, title: "Check Your Email", desc: "Order ID is in your confirmation email" },
                    { icon: Clock, title: "Allow 24 Hours", desc: "Tracking updates after order ships" },
                    { icon: HelpCircle, title: "Need Help?", desc: "Contact our support team" }
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-xl bg-[#1a1f3d]/50 border border-[#2a2f4d] text-center transition-all duration-300 hover:border-[#cca666]/30"
                    >
                      <div className="h-10 w-10 rounded-lg bg-[#cca666]/10 flex items-center justify-center mx-auto mb-3">
                        <item.icon className="h-5 w-5 text-[#cca666]" />
                      </div>
                      <h3 className="font-medium text-[#efdfab] mb-1">{item.title}</h3>
                      <p className="text-xs text-[#efdfab]/50">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Tracking Results */
              <div className="space-y-6 animate-fade-in">
                {/* Back Button */}
                <button
                  onClick={resetTracking}
                  className="inline-flex items-center gap-2 text-[#efdfab]/60 hover:text-[#cca666] transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Track Another Order</span>
                </button>
                {/* Order Summary Card */}
                <div className="p-6 md:p-8 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold text-[#efdfab]">Order #{trackingResult.id}</h2>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${trackingResult.status.bgColor} ${trackingResult.status.color} border ${trackingResult.status.borderColor}`}>
                          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                          {trackingResult.status.status}
                        </span>
                      </div>
                      <p className="text-[#efdfab]/60">
                        Carrier: {trackingResult.carrier} • Tracking: {trackingResult.trackingNumber}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[#141833] border border-[#cca666]/20">
                      <Calendar className="h-6 w-6 text-[#cca666]" />
                      <div>
                        <p className="text-xs text-[#efdfab]/50">Estimated Delivery</p>
                        <p className="font-semibold text-[#efdfab]">{trackingResult.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className="relative mb-8">
                    <div className="h-2 rounded-full bg-[#141833] overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-[#cca666] to-[#efdfab] transition-all duration-1000"
                        style={{ width: '60%' }}
                      />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-[#efdfab]/50">
                      <span>Order Placed</span>
                      <span>In Transit</span>
                      <span>Delivered</span>
                    </div>
                  </div>
                  {/* Shipping Address */}
                  <div className="p-4 rounded-xl bg-[#141833] border border-[#2a2f4d] flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-[#cca666]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-[#cca666]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#efdfab]/50 mb-1">Shipping To</p>
                      <p className="font-medium text-[#efdfab]">{trackingResult.shippingAddress.name}</p>
                      <p className="text-sm text-[#efdfab]/70">{trackingResult.shippingAddress.address}</p>
                      <p className="text-sm text-[#efdfab]/70">{trackingResult.shippingAddress.city}</p>
                    </div>
                  </div>
                </div>
                {/* Timeline */}
                <div className="p-6 md:p-8 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                  <h3 className="text-xl font-bold text-[#efdfab] mb-6 flex items-center gap-3">
                    <Truck className="h-5 w-5 text-[#cca666]" />
                    Shipment Progress
                  </h3>
                  <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#cca666] via-[#cca666]/50 to-[#2a2f4d]" />
                    <div className="space-y-6">
                      {trackingResult.events.map((event: any, index: number) => (
                        <div 
                          key={index}
                          className={`relative flex gap-4 pl-12 transition-all duration-300 ${
                            activeEvent === index ? 'scale-[1.02]' : ''
                          }`}
                          onMouseEnter={() => setActiveEvent(index)}
                          onMouseLeave={() => setActiveEvent(null)}
                        >
                          {/* Icon */}
                          <div className={`absolute left-0 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                            event.current 
                              ? 'bg-[#cca666] shadow-lg shadow-[#cca666]/30 animate-pulse' 
                              : event.completed 
                                ? 'bg-green-500' 
                                : 'bg-[#2a2f4d]'
                          }`}>
                            <event.icon className={`h-5 w-5 ${
                              event.current || event.completed ? 'text-[#0C0f25]' : 'text-[#efdfab]/40'
                            }`} />
                          </div>
                          {/* Content */}
                          <div className={`flex-1 p-4 rounded-xl border transition-all duration-300 ${
                            event.current 
                              ? 'bg-[#cca666]/10 border-[#cca666]/30' 
                              : event.completed
                                ? 'bg-[#141833] border-[#2a2f4d] hover:border-[#cca666]/20'
                                : 'bg-[#141833]/50 border-[#2a2f4d]/50'
                          }`}>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                              <span className={`font-semibold ${
                                event.current ? 'text-[#cca666]' : event.completed ? 'text-[#efdfab]' : 'text-[#efdfab]/40'
                              }`}>
                                {event.status}
                              </span>
                              <span className={`text-sm ${
                                event.completed ? 'text-[#efdfab]/60' : 'text-[#efdfab]/30'
                              }`}>
                                {event.date} • {event.time}
                              </span>
                            </div>
                            <p className={`text-sm ${
                              event.completed ? 'text-[#efdfab]/70' : 'text-[#efdfab]/30'
                            }`}>
                              {event.description}
                            </p>
                            <div className={`flex items-center gap-1.5 mt-2 text-xs ${
                              event.completed ? 'text-[#efdfab]/50' : 'text-[#efdfab]/20'
                            }`}>
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Order Items */}
                <div className="p-6 md:p-8 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                  <h3 className="text-xl font-bold text-[#efdfab] mb-6 flex items-center gap-3">
                    <Package className="h-5 w-5 text-[#cca666]" />
                    Items in This Shipment
                  </h3>
                  <div className="space-y-4">
                    {trackingResult.items.map((item: any, index: number) => (
                      <div 
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-xl bg-[#141833] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/20"
                      >
                        <div className="h-16 w-16 rounded-lg bg-[#cca666]/10 flex items-center justify-center flex-shrink-0">
                          <ShoppingBag className="h-8 w-8 text-[#cca666]" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-[#efdfab]">{item.name}</h4>
                          <p className="text-sm text-[#efdfab]/60">
                            Size: {item.size} • Color: {item.color} • Qty: {item.qty}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-[#efdfab]">${item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Help Section */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-[#cca666]/10 via-[#1a1f3d] to-[#efdfab]/10 border border-[#cca666]/20">
                  <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                    <div className="h-16 w-16 rounded-2xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="h-8 w-8 text-[#cca666]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#efdfab] mb-1">Need Help with Your Order?</h3>
                      <p className="text-[#efdfab]/60 text-sm">
                        Our customer support team is available 24/7 to assist you with any questions.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Contact Us
                      </Link>
                      <a
                        href="tel:+18885550123"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold text-sm transition-all duration-300 hover:bg-[#cca666]/10"
                      >
                        <Phone className="h-4 w-4" />
                        Call
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-transparent to-[#141833]/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-4">
              Tracking Made Easy
            </h2>
            <p className="text-[#efdfab]/60 max-w-2xl mx-auto">
              Stay informed every step of the way with our comprehensive tracking features.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: MapPin, title: "Real-Time GPS", desc: "Track your package location in real-time" },
              { icon: Mail, title: "Email Updates", desc: "Get notified at every milestone" },
              { icon: Plane, title: "Fast Shipping", desc: "Express delivery options available" },
              { icon: PackageCheck, title: "Delivery Proof", desc: "Photo confirmation on delivery" }
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] text-center transition-all duration-300 hover:border-[#cca666]/30 hover:shadow-lg hover:shadow-[#cca666]/5 hover:-translate-y-1"
              >
                <div className="h-14 w-14 rounded-xl bg-[#cca666]/10 flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#cca666]/20">
                  <feature.icon className="h-7 w-7 text-[#cca666]" />
                </div>
                <h3 className="font-semibold text-[#efdfab] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#efdfab]/60">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Image 
              alt="logo"
              src="/z-logo.jpg"
              width={50}
              height={50}
              className="h-12 w-12 mx-auto mb-6 rounded-full"
            />
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Continue Shopping
            </h2>
            <p className="text-lg text-[#efdfab]/60 mb-8">
              Discover more amazing pieces from our latest collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
              >
                Shop New Arrivals
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10 hover:border-[#cca666]"
              >
                Get Help
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
