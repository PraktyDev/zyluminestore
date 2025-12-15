"use client"
import Link from "next/link"
import { Sparkles, Instagram, Twitter, Facebook, Youtube, ArrowRight, Mail } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isHovered, setIsHovered] = useState<string | null>(null)
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setTimeout(() => setIsSubscribed(false), 3000)
      setEmail("")
    }
  }
  const footerLinks = {
    shop: [
      { href: "/products?category=women", label: "Women" },
      { href: "/products?category=men", label: "Men" },
      { href: "/new-arrivals", label: "New Arrivals" },
      { href: "/sale", label: "Sale" },
    ],
    support: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
      { href: "/tracking", label: "Track Order" },
      { href: "/shipping", label: "Shipping & Returns" },
    ],
    legal: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  }
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "Youtube" },
  ]
  return (
    <footer className="relative border-t border-[#2a2f4d] bg-gradient-to-b from-[#0C0f25] to-[#080a1a] overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#cca666]/5 rounded-full blur-[150px]" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#efdfab]/3 rounded-full blur-[120px]" />
      </div>
      <div className="container mx-auto relative px-4 md:px-6 py-16 md:py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="group inline-flex items-center space-x-2">
              <Image
                alt='logo'
                src='/z-logo.jpg'
                width={50}
                height={50}
                className="h-7 w-7 rounded-full text-[#cca666] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
              />
              <span className="text-2xl font-bold gradient-text">Zylumine</span>
            </Link>
            <p className="text-[#efdfab]/60 text-sm leading-relaxed max-w-xs">
              Modern fashion for the digital age. Experience AI-powered shopping that understands your unique style.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group relative h-10 w-10 rounded-xl bg-[#141833] border border-[#2a2f4d] flex items-center justify-center transition-all duration-300 hover:border-[#cca666]/50 hover:bg-[#cca666]/10"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4 text-[#efdfab]/60 transition-all duration-300 group-hover:text-[#cca666] group-hover:scale-110" />
                  <span className="absolute inset-0 rounded-xl bg-[#cca666]/0 group-hover:bg-[#cca666]/5 transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>
          {/* Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Shop */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-[#efdfab] tracking-wider uppercase">Shop</h4>
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="group text-sm text-[#efdfab]/60 hover:text-[#cca666] transition-colors duration-300 inline-flex items-center"
                      onMouseEnter={() => setIsHovered(link.label)}
                      onMouseLeave={() => setIsHovered(null)}
                    >
                      <span className={`transform transition-transform duration-300 ${isHovered === link.label ? 'translate-x-1' : ''}`}>
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Support */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-[#efdfab] tracking-wider uppercase">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="group text-sm text-[#efdfab]/60 hover:text-[#cca666] transition-colors duration-300 inline-flex items-center"
                      onMouseEnter={() => setIsHovered(link.label)}
                      onMouseLeave={() => setIsHovered(null)}
                    >
                      <span className={`transform transition-transform duration-300 ${isHovered === link.label ? 'translate-x-1' : ''}`}>
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Legal */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-[#efdfab] tracking-wider uppercase">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="group text-sm text-[#efdfab]/60 hover:text-[#cca666] transition-colors duration-300 inline-flex items-center"
                      onMouseEnter={() => setIsHovered(link.label)}
                      onMouseLeave={() => setIsHovered(null)}
                    >
                      <span className={`transform transition-transform duration-300 ${isHovered === link.label ? 'translate-x-1' : ''}`}>
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Newsletter Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold text-[#efdfab] tracking-wider uppercase">Stay Updated</h4>
            <p className="text-sm text-[#efdfab]/60">
              Subscribe for exclusive offers and the latest drops.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#efdfab]/40 transition-colors group-focus-within:text-[#cca666]" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  className="h-12 w-full rounded-xl bg-[#141833]/80 border border-[#2a2f4d] pl-11 pr-4 text-sm text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                  required
                />
              </div>
              <button 
                type="submit"
                className="group relative w-full h-12 overflow-hidden rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/25"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubscribed ? (
                    <>
                      <span className="animate-fade-in">Thanks for subscribing!</span>
                      <span className="text-lg">✨</span>
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#efdfab] to-[#cca666] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
              </button>
            </form>
          </div>
        </div>
        {/* Divider */}
        <div className="mt-16 pt-8 border-t border-[#2a2f4d]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#efdfab]/40">
              © {new Date().getFullYear()} Zylumine Store. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#efdfab]/40">
              <span>Made with</span>
              <span className="text-[#cca666] animate-pulse">♥</span>
              <span>for fashion lovers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
