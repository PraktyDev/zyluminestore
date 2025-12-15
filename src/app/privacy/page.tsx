"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Sparkles, 
  ArrowRight, 
  FileText,
  ChevronRight,
  Shield,
  Eye,
  Database,
  Share2,
  Cookie,
  Lock,
  UserCheck,
  Baby,
  Globe,
  Mail,
  Clock,
  CheckCircle,
  ArrowUp,
  AlertCircle,
  Settings,
  Trash2,
  Download,
  Bell,
  Fingerprint
} from "lucide-react"
// Table of Contents
const tableOfContents = [
  { id: "introduction", title: "Introduction", icon: FileText },
  { id: "information-collect", title: "Information We Collect", icon: Database },
  { id: "how-we-use", title: "How We Use Your Information", icon: Settings },
  { id: "information-sharing", title: "Information Sharing", icon: Share2 },
  { id: "cookies", title: "Cookies & Tracking", icon: Cookie },
  { id: "data-security", title: "Data Security", icon: Lock },
  { id: "your-rights", title: "Your Rights", icon: UserCheck },
  { id: "data-retention", title: "Data Retention", icon: Trash2 },
  { id: "children", title: "Children's Privacy", icon: Baby },
  { id: "international", title: "International Transfers", icon: Globe },
  { id: "updates", title: "Policy Updates", icon: Bell },
  { id: "contact", title: "Contact Us", icon: Mail },
]
// Privacy Content
const privacyContent = [
  {
    id: "introduction",
    title: "Introduction",
    icon: FileText,
    content: [
      {
        subtitle: "Our Commitment to Privacy",
        text: "At Zylumine, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our mobile application, or make a purchase from our store."
      },
      {
        subtitle: "Scope of This Policy",
        text: "This Privacy Policy applies to all information collected through our website (zyluminestore.com), mobile applications, and any related services, sales, marketing, or events (collectively, the \"Services\"). Please read this policy carefully to understand our practices regarding your personal data."
      },
      {
        subtitle: "Your Consent",
        text: "By using our Services, you consent to the collection and use of your information as described in this Privacy Policy. If you do not agree with our policies and practices, please do not use our Services."
      }
    ]
  },
  {
    id: "information-collect",
    title: "Information We Collect",
    icon: Database,
    content: [
      {
        subtitle: "Personal Information You Provide",
        text: "We collect information you voluntarily provide when you register for an account, make a purchase, subscribe to our newsletter, participate in promotions, or contact us. This may include: name, email address, postal address, phone number, payment information, and any other information you choose to provide."
      },
      {
        subtitle: "Information Collected Automatically",
        text: "When you access our Services, we automatically collect certain information about your device and usage, including: IP address, browser type and version, operating system, referring URLs, pages viewed, time spent on pages, click patterns, and device identifiers."
      },
      {
        subtitle: "Information from Third Parties",
        text: "We may receive information about you from third parties, including: social media platforms when you connect your account, payment processors, analytics providers, advertising partners, and other business partners."
      },
      {
        subtitle: "AI Styling Data",
        text: "If you use our AI styling features, we collect additional information such as: style preferences, body measurements (if provided), purchase history, browsing behavior, and feedback on recommendations to improve our AI algorithms."
      }
    ]
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    icon: Settings,
    content: [
      {
        subtitle: "Providing Our Services",
        text: "We use your information to: process and fulfill orders, manage your account, provide customer support, personalize your shopping experience, and deliver AI-powered styling recommendations."
      },
      {
        subtitle: "Communication",
        text: "We may use your information to: send order confirmations and shipping updates, respond to your inquiries, send promotional emails (with your consent), notify you about changes to our Services, and provide relevant product recommendations."
      },
      {
        subtitle: "Improvement and Analytics",
        text: "We analyze information to: improve our website and Services, develop new features and products, understand customer preferences and trends, optimize our AI styling algorithms, and measure the effectiveness of our marketing."
      },
      {
        subtitle: "Legal and Security",
        text: "We may use your information to: comply with legal obligations, enforce our Terms of Service, prevent fraud and abuse, protect our rights and property, and ensure the security of our Services."
      }
    ]
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    icon: Share2,
    content: [
      {
        subtitle: "Service Providers",
        text: "We share information with third-party service providers who perform services on our behalf, including: payment processing, shipping and fulfillment, email delivery, analytics, customer support, and cloud hosting. These providers are contractually obligated to protect your information."
      },
      {
        subtitle: "Business Partners",
        text: "We may share information with business partners for joint marketing initiatives, co-branded products or services, and promotional campaigns. We will obtain your consent before sharing your information for these purposes."
      },
      {
        subtitle: "Legal Requirements",
        text: "We may disclose your information if required by law, court order, or government request, or if we believe disclosure is necessary to: protect our rights or property, prevent fraud or illegal activity, protect the safety of our users or the public, or comply with legal obligations."
      },
      {
        subtitle: "Business Transfers",
        text: "In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred to the acquiring entity. We will notify you of any such change and any choices you may have regarding your information."
      }
    ]
  },
  {
    id: "cookies",
    title: "Cookies & Tracking Technologies",
    icon: Cookie,
    content: [
      {
        subtitle: "What Are Cookies",
        text: "Cookies are small text files stored on your device when you visit our website. They help us recognize your browser, remember your preferences, and understand how you use our Services. We also use similar technologies like pixels, beacons, and local storage."
      },
      {
        subtitle: "Types of Cookies We Use",
        text: "Essential Cookies: Required for basic site functionality. Performance Cookies: Help us understand how visitors interact with our site. Functional Cookies: Remember your preferences and settings. Advertising Cookies: Deliver relevant ads and measure campaign effectiveness."
      },
      {
        subtitle: "Third-Party Cookies",
        text: "We allow certain third parties to place cookies on our site for analytics and advertising purposes. These include Google Analytics, Facebook Pixel, and other advertising networks. These third parties have their own privacy policies governing their use of cookies."
      },
      {
        subtitle: "Managing Cookies",
        text: "You can control cookies through your browser settings. Most browsers allow you to block or delete cookies. However, blocking certain cookies may affect the functionality of our Services. You can also opt out of interest-based advertising through industry opt-out tools."
      }
    ]
  },
  {
    id: "data-security",
    title: "Data Security",
    icon: Lock,
    content: [
      {
        subtitle: "Security Measures",
        text: "We implement industry-standard security measures to protect your information, including: SSL/TLS encryption for data transmission, secure payment processing through PCI-compliant providers, regular security audits and vulnerability assessments, access controls and authentication requirements, and employee training on data protection."
      },
      {
        subtitle: "Data Breach Response",
        text: "In the event of a data breach that affects your personal information, we will notify you promptly in accordance with applicable laws. We will also take immediate steps to contain the breach, investigate the cause, and prevent future incidents."
      },
      {
        subtitle: "Your Responsibility",
        text: "While we take extensive measures to protect your data, you also play a role in security. Please keep your account credentials confidential, use strong passwords, log out of shared devices, and notify us immediately if you suspect unauthorized access to your account."
      }
    ]
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    icon: UserCheck,
    content: [
      {
        subtitle: "Access and Portability",
        text: "You have the right to request a copy of the personal information we hold about you. You can also request that we provide this information in a portable, machine-readable format."
      },
      {
        subtitle: "Correction and Deletion",
        text: "You have the right to correct inaccurate information and request deletion of your personal data. We will comply with deletion requests unless we have a legal obligation to retain the information or need it for legitimate business purposes."
      },
      {
        subtitle: "Opt-Out Rights",
        text: "You have the right to: unsubscribe from marketing emails at any time, opt out of personalized advertising, disable cookies through your browser settings, and request that we stop processing your data for certain purposes."
      },
      {
        subtitle: "Exercising Your Rights",
        text: "To exercise any of these rights, please contact us at privacy@zylumine.com or through your account settings. We will respond to your request within 30 days. We may need to verify your identity before processing certain requests."
      }
    ]
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: Trash2,
    content: [
      {
        subtitle: "Retention Periods",
        text: "We retain your personal information for as long as necessary to fulfill the purposes described in this Privacy Policy, unless a longer retention period is required by law. Account information is retained while your account is active. Transaction records are retained for 7 years for tax and legal purposes."
      },
      {
        subtitle: "Account Deletion",
        text: "When you delete your account, we will delete or anonymize your personal information within 90 days, except for information we are required to retain for legal, tax, or regulatory purposes. Some information may persist in backups for a limited period."
      },
      {
        subtitle: "Anonymized Data",
        text: "We may retain anonymized or aggregated data that does not identify you personally for analytics, research, and service improvement purposes. This data cannot be used to identify you and is not subject to deletion requests."
      }
    ]
  },
  {
    id: "children",
    title: "Children's Privacy",
    icon: Baby,
    content: [
      {
        subtitle: "Age Restrictions",
        text: "Our Services are not intended for children under the age of 16. We do not knowingly collect personal information from children under 16. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately."
      },
      {
        subtitle: "Parental Rights",
        text: "If we learn that we have collected personal information from a child under 16, we will take steps to delete that information as quickly as possible. Parents or guardians may contact us to request deletion of their child's information or to exercise other privacy rights on their behalf."
      }
    ]
  },
  {
    id: "international",
    title: "International Data Transfers",
    icon: Globe,
    content: [
      {
        subtitle: "Data Location",
        text: "Our primary servers are located in the United States. If you access our Services from outside the United States, your information may be transferred to, stored, and processed in the United States or other countries where our service providers operate."
      },
      {
        subtitle: "Transfer Safeguards",
        text: "When we transfer personal information internationally, we implement appropriate safeguards to protect your data, including: Standard Contractual Clauses approved by relevant authorities, data processing agreements with service providers, and compliance with applicable international transfer frameworks."
      },
      {
        subtitle: "EU/UK Users",
        text: "If you are located in the European Union or United Kingdom, we process your data in accordance with GDPR requirements. You have additional rights under GDPR, including the right to lodge a complaint with a supervisory authority."
      }
    ]
  },
  {
    id: "updates",
    title: "Policy Updates",
    icon: Bell,
    content: [
      {
        subtitle: "Changes to This Policy",
        text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, legal requirements, or for other operational reasons. We will notify you of material changes by posting the updated policy on our website and updating the \"Last Updated\" date."
      },
      {
        subtitle: "Notification of Changes",
        text: "For significant changes that affect how we use your personal information, we will provide additional notice, such as an email notification or a prominent notice on our website. We encourage you to review this Privacy Policy periodically."
      },
      {
        subtitle: "Your Continued Use",
        text: "Your continued use of our Services after any changes to this Privacy Policy constitutes your acceptance of the updated policy. If you do not agree with the changes, please stop using our Services and contact us to delete your account."
      }
    ]
  },
  {
    id: "contact",
    title: "Contact Us",
    icon: Mail,
    content: [
      {
        subtitle: "Privacy Questions",
        text: "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Privacy Team:"
      }
    ]
  }
]
// Data we collect visual breakdown
const dataCategories = [
  { icon: Fingerprint, label: "Identity Data", desc: "Name, email, account info" },
  { icon: Globe, label: "Technical Data", desc: "IP, browser, device info" },
  { icon: Eye, label: "Usage Data", desc: "Browsing, clicks, preferences" },
  { icon: Database, label: "Transaction Data", desc: "Orders, payments, history" },
]
export default function PrivacyPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("introduction")
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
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
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#cca666]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#efdfab]/5 rounded-full blur-[120px]" />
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
              <Shield className="h-4 w-4 text-[#cca666]" />
              <span className="text-sm text-[#efdfab]">Your Privacy Matters</span>
            </div>
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Privacy Policy</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 mb-6 max-w-2xl mx-auto">
              We're committed to protecting your personal information and being transparent about how we collect, use, and share your data.
            </p>
            {/* Last Updated */}
            <div className="inline-flex items-center gap-2 text-sm text-[#efdfab]/50">
              <Clock className="h-4 w-4" />
              <span>Last Updated: January 15, 2025</span>
            </div>
          </div>
        </div>
      </section>
      {/* Data Categories Visual */}
      <section className="py-12 -mt-8 relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
              <h3 className="text-lg font-semibold text-[#efdfab] mb-4 text-center">Data We Collect at a Glance</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dataCategories.map((cat, index) => (
                  <div 
                    key={index}
                    className="group p-4 rounded-xl bg-[#141833] border border-[#2a2f4d] text-center transition-all duration-300 hover:border-[#cca666]/30 hover:bg-[#cca666]/5"
                  >
                    <div className="h-12 w-12 rounded-xl bg-[#cca666]/10 flex items-center justify-center mx-auto mb-3 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#cca666]/20">
                      <cat.icon className="h-6 w-6 text-[#cca666]" />
                    </div>
                    <h4 className="font-medium text-[#efdfab] text-sm mb-1">{cat.label}</h4>
                    <p className="text-xs text-[#efdfab]/50">{cat.desc}</p>
                  </div>
                ))}
              </div>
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
                  Contents
                </h3>
                <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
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
                <nav className="mt-2 p-4 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] space-y-1 max-h-[50vh] overflow-y-auto">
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
            {/* Privacy Content */}
            <div className="space-y-12">
              {/* Privacy Highlights Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#cca666]/10 to-[#efdfab]/5 border border-[#cca666]/20">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="h-6 w-6 text-[#cca666]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#efdfab] mb-2">Privacy Highlights</h3>
                    <ul className="space-y-2 text-sm text-[#efdfab]/70">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        We never sell your personal data to third parties
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        You can request deletion of your data at any time
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        All data is encrypted in transit and at rest
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        GDPR and CCPA compliant practices
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              {privacyContent.map((section, sectionIndex) => (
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
                        <div className="p-6 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] hover:border-[#cca666]/30 transition-all duration-300">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="h-10 w-10 rounded-lg bg-[#cca666]/20 flex items-center justify-center">
                              <Mail className="h-5 w-5 text-[#cca666]" />
                            </div>
                            <div>
                              <p className="text-sm text-[#efdfab]/60">Privacy Team Email</p>
                              <a href="mailto:privacy@zylumine.com" className="text-[#cca666] hover:underline">
                                privacy@zylumine.com
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="p-6 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] hover:border-[#cca666]/30 transition-all duration-300">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="h-10 w-10 rounded-lg bg-[#cca666]/20 flex items-center justify-center">
                              <Shield className="h-5 w-5 text-[#cca666]" />
                            </div>
                            <div>
                              <p className="text-sm text-[#efdfab]/60">Data Protection Officer</p>
                              <a href="mailto:dpo@zylumine.com" className="text-[#cca666] hover:underline">
                                dpo@zylumine.com
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  {/* Section Divider */}
                  {sectionIndex < privacyContent.length - 1 && (
                    <div className="mt-12 h-px bg-gradient-to-r from-transparent via-[#2a2f4d] to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Your Rights Summary */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-transparent to-[#141833]/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-4">Your Privacy Rights</h3>
              <p className="text-[#efdfab]/60">Take control of your data with these rights</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { icon: Eye, title: "Right to Access", desc: "Request a copy of your data" },
                { icon: Settings, title: "Right to Correct", desc: "Update inaccurate information" },
                { icon: Trash2, title: "Right to Delete", desc: "Request erasure of your data" },
                { icon: Download, title: "Right to Portability", desc: "Export your data" },
                { icon: Lock, title: "Right to Restrict", desc: "Limit how we use your data" },
                { icon: Bell, title: "Right to Object", desc: "Opt out of certain processing" },
              ].map((right, index) => (
                <div 
                  key={index}
                  className="group p-5 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/30 hover:shadow-lg hover:shadow-[#cca666]/5 hover:-translate-y-1"
                >
                  <div className="h-10 w-10 rounded-lg bg-[#cca666]/10 flex items-center justify-center mb-3 transition-all duration-300 group-hover:bg-[#cca666]/20 group-hover:scale-110">
                    <right.icon className="h-5 w-5 text-[#cca666]" />
                  </div>
                  <h4 className="font-semibold text-[#efdfab] mb-1">{right.title}</h4>
                  <p className="text-sm text-[#efdfab]/60">{right.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
              >
                Exercise Your Rights
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Cookie Preferences Banner */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1a1f3d] to-[#141833] border border-[#2a2f4d]">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="h-16 w-16 rounded-2xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                  <Cookie className="h-8 w-8 text-[#cca666]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#efdfab] mb-2">Manage Cookie Preferences</h3>
                  <p className="text-[#efdfab]/60 text-sm mb-4">
                    Control which cookies you allow us to use. You can adjust your preferences at any time.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30">
                      Manage Preferences
                    </button>
                    <Link
                      href="/cookies"
                      className="px-5 py-2.5 rounded-lg border border-[#cca666]/50 text-[#efdfab] font-medium text-sm transition-all duration-300 hover:bg-[#cca666]/10"
                    >
                      Cookie Policy
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Related Pages */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h3 className="text-2xl font-bold text-[#efdfab] mb-8 text-center">Related Legal Documents</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Terms of Service", desc: "Our terms and conditions", href: "/terms", icon: FileText },
              { title: "Cookie Policy", desc: "How we use cookies", href: "/cookies", icon: Cookie },
              { title: "Shipping & Returns", desc: "Delivery and return info", href: "/shipping", icon: Globe },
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