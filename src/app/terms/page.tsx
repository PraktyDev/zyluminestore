"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Sparkles, 
  ArrowRight, 
  FileText,
  ChevronRight,
  ScrollText,
  Shield,
  CreditCard,
  Package,
  RotateCcw,
  AlertTriangle,
  Scale,
  Globe,
  Mail,
  Clock,
  CheckCircle,
  ArrowUp
} from "lucide-react"
// Table of Contents
const tableOfContents = [
  { id: "acceptance", title: "Acceptance of Terms", icon: CheckCircle },
  { id: "account", title: "Account Registration", icon: Shield },
  { id: "products", title: "Products & Services", icon: Package },
  { id: "orders", title: "Orders & Payment", icon: CreditCard },
  { id: "shipping", title: "Shipping & Delivery", icon: Globe },
  { id: "returns", title: "Returns & Refunds", icon: RotateCcw },
  { id: "intellectual", title: "Intellectual Property", icon: ScrollText },
  { id: "liability", title: "Limitation of Liability", icon: AlertTriangle },
  { id: "disputes", title: "Dispute Resolution", icon: Scale },
  { id: "changes", title: "Changes to Terms", icon: FileText },
  { id: "contact", title: "Contact Information", icon: Mail },
]
// Terms Content
const termsContent = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    icon: CheckCircle,
    content: [
      {
        subtitle: "Agreement to Terms",
        text: "By accessing or using the Zylumine website, mobile application, or any of our services (collectively, the \"Services\"), you agree to be bound by these Terms of Service (\"Terms\"). If you do not agree to these Terms, please do not use our Services."
      },
      {
        subtitle: "Eligibility",
        text: "You must be at least 18 years old to use our Services. By using our Services, you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into these Terms."
      },
      {
        subtitle: "Additional Terms",
        text: "Some features of our Services may be subject to additional terms and conditions, which will be presented to you when you access those features. Such additional terms are incorporated into these Terms by reference."
      }
    ]
  },
  {
    id: "account",
    title: "Account Registration",
    icon: Shield,
    content: [
      {
        subtitle: "Account Creation",
        text: "To access certain features of our Services, you may need to create an account. You agree to provide accurate, current, and complete information during registration and to keep your account information updated."
      },
      {
        subtitle: "Account Security",
        text: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account."
      },
      {
        subtitle: "Account Termination",
        text: "We reserve the right to suspend or terminate your account at any time for any reason, including if we believe you have violated these Terms or engaged in fraudulent activity."
      }
    ]
  },
  {
    id: "products",
    title: "Products & Services",
    icon: Package,
    content: [
      {
        subtitle: "Product Information",
        text: "We strive to provide accurate product descriptions, images, and pricing. However, we do not warrant that product descriptions, colors, or other content is accurate, complete, or error-free. Colors may vary due to monitor settings."
      },
      {
        subtitle: "AI Styling Services",
        text: "Our AI-powered styling recommendations are provided for informational purposes only. While we use advanced algorithms to provide personalized suggestions, we cannot guarantee that our recommendations will meet your specific needs or preferences."
      },
      {
        subtitle: "Availability",
        text: "All products are subject to availability. We reserve the right to limit quantities, discontinue products, or refuse orders at our discretion without prior notice."
      }
    ]
  },
  {
    id: "orders",
    title: "Orders & Payment",
    icon: CreditCard,
    content: [
      {
        subtitle: "Order Acceptance",
        text: "Your order constitutes an offer to purchase products from us. We reserve the right to accept or reject any order for any reason. An order is not accepted until we send you an order confirmation email."
      },
      {
        subtitle: "Pricing",
        text: "All prices are displayed in USD unless otherwise noted. Prices are subject to change without notice. We are not responsible for typographical errors in pricing. If we discover an error, we will notify you and give you the option to proceed or cancel your order."
      },
      {
        subtitle: "Payment Methods",
        text: "We accept major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and Shop Pay. All payments are processed securely through our payment providers. You agree to pay all charges incurred by you or on your behalf."
      },
      {
        subtitle: "Sales Tax",
        text: "Applicable sales tax will be added to your order based on your shipping address. International orders may be subject to additional customs duties and import taxes, which are the responsibility of the recipient."
      }
    ]
  },
  {
    id: "shipping",
    title: "Shipping & Delivery",
    icon: Globe,
    content: [
      {
        subtitle: "Shipping Methods",
        text: "We offer standard and express shipping options. Shipping times and costs vary based on your location and the shipping method selected. Estimated delivery times are not guaranteed and may be affected by factors outside our control."
      },
      {
        subtitle: "International Shipping",
        text: "We ship to over 50 countries worldwide. International orders may be subject to customs inspection and delays. Any customs duties, taxes, or fees are the responsibility of the recipient."
      },
      {
        subtitle: "Risk of Loss",
        text: "Risk of loss and title for products pass to you upon delivery to the carrier. We are not responsible for delays, losses, or damages caused by the carrier after shipment."
      }
    ]
  },
  {
    id: "returns",
    title: "Returns & Refunds",
    icon: RotateCcw,
    content: [
      {
        subtitle: "Return Policy",
        text: "We offer a 30-day return policy for most items. Products must be unworn, unwashed, and in their original condition with all tags attached. Some items, such as intimates and swimwear, are final sale and cannot be returned."
      },
      {
        subtitle: "Return Process",
        text: "To initiate a return, please visit our Returns Portal or contact customer service. You will receive a prepaid return label for US orders. International return shipping costs are the responsibility of the customer unless the return is due to our error."
      },
      {
        subtitle: "Refunds",
        text: "Refunds will be processed within 5-7 business days after we receive and inspect the returned items. Refunds will be issued to the original payment method. Shipping costs are non-refundable unless the return is due to our error."
      },
      {
        subtitle: "Exchanges",
        text: "We offer free exchanges for different sizes or colors within the US. To request an exchange, please contact customer service within 30 days of delivery."
      }
    ]
  },
  {
    id: "intellectual",
    title: "Intellectual Property",
    icon: ScrollText,
    content: [
      {
        subtitle: "Ownership",
        text: "All content on our Services, including text, graphics, logos, images, videos, and software, is the property of Zylumine or our licensors and is protected by copyright, trademark, and other intellectual property laws."
      },
      {
        subtitle: "Limited License",
        text: "We grant you a limited, non-exclusive, non-transferable license to access and use our Services for personal, non-commercial purposes. You may not copy, modify, distribute, sell, or lease any part of our Services without our prior written consent."
      },
      {
        subtitle: "Trademarks",
        text: "\"Zylumine,\" our logo, and other marks are trademarks of Zylumine. You may not use our trademarks without our prior written permission. All other trademarks appearing on our Services are the property of their respective owners."
      }
    ]
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    icon: AlertTriangle,
    content: [
      {
        subtitle: "Disclaimer of Warranties",
        text: "OUR SERVICES ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE\" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DISCLAIM ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT."
      },
      {
        subtitle: "Limitation of Liability",
        text: "TO THE MAXIMUM EXTENT PERMITTED BY LAW, ZYLUMINE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF OUR SERVICES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE PRODUCTS OR SERVICES GIVING RISE TO THE CLAIM."
      },
      {
        subtitle: "Indemnification",
        text: "You agree to indemnify and hold harmless Zylumine, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of our Services or violation of these Terms."
      }
    ]
  },
  {
    id: "disputes",
    title: "Dispute Resolution",
    icon: Scale,
    content: [
      {
        subtitle: "Governing Law",
        text: "These Terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law principles."
      },
      {
        subtitle: "Arbitration",
        text: "Any dispute arising from these Terms or your use of our Services shall be resolved through binding arbitration in New York, NY, in accordance with the rules of the American Arbitration Association. You waive any right to participate in a class action lawsuit or class-wide arbitration."
      },
      {
        subtitle: "Exceptions",
        text: "Notwithstanding the above, either party may seek injunctive relief in any court of competent jurisdiction to protect its intellectual property rights or confidential information."
      }
    ]
  },
  {
    id: "changes",
    title: "Changes to Terms",
    icon: FileText,
    content: [
      {
        subtitle: "Modifications",
        text: "We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the \"Last Updated\" date. Your continued use of our Services after such changes constitutes your acceptance of the new Terms."
      },
      {
        subtitle: "Review",
        text: "We encourage you to review these Terms periodically to stay informed of any updates. If you do not agree to the modified Terms, you must stop using our Services."
      }
    ]
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: Mail,
    content: [
      {
        subtitle: "Questions",
        text: "If you have any questions about these Terms of Service, please contact us:"
      }
    ]
  }
]
export default function TermsPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("acceptance")
  const [showScrollTop, setShowScrollTop] = useState(false)
  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => {
      // Show/hide scroll to top button
      setShowScrollTop(window.scrollY > 500)
      // Update active section based on scroll position
      const sections = tableOfContents.map(item => item.id)
      for (const sectionId of sections.reverse()) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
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
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#cca666 1px, transparent 1px), linear-gradient(90deg, #cca666 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        {/* Content */}
        <div className="container mx-auto relative z-10 px-4 md:px-6">
          <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30 mb-6">
              <ScrollText className="h-4 w-4 text-[#cca666]" />
              <span className="text-sm text-[#efdfab]">Legal</span>
            </div>
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Terms of Service</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 mb-6 max-w-2xl mx-auto">
              Please read these terms carefully before using our services. By using Zylumine, you agree to be bound by these terms.
            </p>
            {/* Last Updated */}
            <div className="inline-flex items-center gap-2 text-sm text-[#efdfab]/50">
              <Clock className="h-4 w-4" />
              <span>Last Updated: January 15, 2025</span>
            </div>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-12">
            {/* Sidebar - Table of Contents */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                <h3 className="text-lg font-semibold text-[#efdfab] mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#cca666]" />
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {tableOfContents.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left transition-all duration-300 ${
                        activeSection === item.id
                          ? 'bg-[#cca666]/20 text-[#cca666] border-l-2 border-[#cca666]'
                          : 'text-[#efdfab]/60 hover:text-[#efdfab] hover:bg-[#141833]'
                      }`}
                    >
                      <item.icon className={`h-4 w-4 flex-shrink-0 ${
                        activeSection === item.id ? 'text-[#cca666]' : 'text-[#efdfab]/40'
                      }`} />
                      <span className="truncate">{item.title}</span>
                    </button>
                  ))}
                </nav>
                {/* Quick Links */}
                <div className="mt-6 pt-6 border-t border-[#2a2f4d]">
                  <p className="text-xs text-[#efdfab]/40 mb-3">Related Documents</p>
                  <div className="space-y-2">
                    <Link
                      href="/privacy"
                      className="flex items-center gap-2 text-sm text-[#efdfab]/60 hover:text-[#cca666] transition-colors"
                    >
                      <ChevronRight className="h-3 w-3" />
                      Privacy Policy
                    </Link>
                    <Link
                      href="/shipping"
                      className="flex items-center gap-2 text-sm text-[#efdfab]/60 hover:text-[#cca666] transition-colors"
                    >
                      <ChevronRight className="h-3 w-3" />
                      Shipping Policy
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
            {/* Mobile Table of Contents */}
            <div className="lg:hidden mb-8">
              <details className="group">
                <summary className="flex items-center justify-between p-4 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] cursor-pointer list-none">
                  <span className="flex items-center gap-2 font-medium text-[#efdfab]">
                    <FileText className="h-5 w-5 text-[#cca666]" />
                    Table of Contents
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#cca666] transition-transform group-open:rotate-90" />
                </summary>
                <nav className="mt-2 p-4 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] space-y-1">
                  {tableOfContents.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left text-[#efdfab]/60 hover:text-[#efdfab] hover:bg-[#141833] transition-all"
                    >
                      <item.icon className="h-4 w-4 text-[#efdfab]/40" />
                      {item.title}
                    </button>
                  ))}
                </nav>
              </details>
            </div>
            {/* Terms Content */}
            <div className="space-y-12">
              {termsContent.map((section, sectionIndex) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24"
                >
                  {/* Section Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#cca666]/20 to-[#efdfab]/10 border border-[#cca666]/20 flex items-center justify-center">
                      <section.icon className="h-6 w-6 text-[#cca666]" />
                    </div>
                    <div>
                      <span className="text-sm text-[#cca666] font-medium">Section {sectionIndex + 1}</span>
                      <h2 className="text-2xl md:text-3xl font-bold text-[#efdfab]">{section.title}</h2>
                    </div>
                  </div>
                  {/* Section Content */}
                  <div className="space-y-6 pl-0 md:pl-16">
                    {section.content.map((item, itemIndex) => (
                      <div 
                        key={itemIndex}
                        className="p-6 rounded-xl bg-[#1a1f3d]/50 border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/20"
                      >
                        <h3 className="text-lg font-semibold text-[#efdfab] mb-3 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#cca666]" />
                          {item.subtitle}
                        </h3>
                        <p className="text-[#efdfab]/70 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                    {/* Contact Info for Contact Section */}
                    {section.id === "contact" && (
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-6 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d]">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="h-10 w-10 rounded-lg bg-[#cca666]/20 flex items-center justify-center">
                              <Mail className="h-5 w-5 text-[#cca666]" />
                            </div>
                            <div>
                              <p className="text-sm text-[#efdfab]/60">Email</p>
                              <a href="mailto:legal@zylumine.com" className="text-[#cca666] hover:underline">
                                legal@zylumine.com
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="p-6 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d]">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="h-10 w-10 rounded-lg bg-[#cca666]/20 flex items-center justify-center">
                              <Globe className="h-5 w-5 text-[#cca666]" />
                            </div>
                            <div>
                              <p className="text-sm text-[#efdfab]/60">Address</p>
                              <p className="text-[#efdfab]">123 Fashion Ave, NY 10001</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  {/* Section Divider */}
                  {sectionIndex < termsContent.length - 1 && (
                    <div className="mt-12 h-px bg-gradient-to-r from-transparent via-[#2a2f4d] to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Summary Card */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-transparent to-[#141833]/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1a1f3d] to-[#141833] border border-[#2a2f4d]">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-12 w-12 rounded-xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-6 w-6 text-[#cca666]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#efdfab] mb-2">Key Points Summary</h3>
                  <p className="text-[#efdfab]/60">Here's a quick overview of the most important terms:</p>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  "You must be 18+ to use our services",
                  "30-day return policy for unworn items",
                  "We use AI to personalize your experience",
                  "Your data is protected under our Privacy Policy",
                  "Prices are in USD and subject to change",
                  "Disputes are resolved through arbitration"
                ].map((point, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#efdfab]/80">
                    <CheckCircle className="h-5 w-5 text-[#cca666] flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10"
                >
                  View Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Related Pages */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h3 className="text-2xl font-bold text-[#efdfab] mb-8 text-center">Related Legal Documents</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Privacy Policy", desc: "How we collect and use your data", href: "/privacy", icon: Shield },
              { title: "Shipping & Returns", desc: "Delivery and return information", href: "/shipping", icon: Package },
            ].map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="group p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/30 hover:shadow-lg hover:shadow-[#cca666]/5 hover:-translate-y-1"
              >
                <div className="h-12 w-12 rounded-xl bg-[#cca666]/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#cca666]/20 group-hover:scale-110">
                  <item.icon className="h-6 w-6 text-[#cca666]" />
                </div>
                <h4 className="text-lg font-semibold text-[#efdfab] mb-2 group-hover:text-[#cca666] transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-[#efdfab]/60">{item.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-[#cca666] text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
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