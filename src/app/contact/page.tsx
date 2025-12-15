"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle,
  ChevronDown,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  HelpCircle,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  Headphones,
} from "lucide-react";
// Contact Info
const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    details: "hello@zylumine.com",
    subtext: "We reply within 24 hours",
    href: "mailto:hello@zylumine.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    details: "+1 (888) 555-0123",
    subtext: "Mon-Fri, 9am-6pm EST",
    href: "tel:+18885550123",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: "123 Fashion Avenue",
    subtext: "New York, NY 10001",
    href: "#map",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "Mon - Fri: 9am - 6pm",
    subtext: "Sat: 10am - 4pm EST",
    href: null,
  },
];

// Social Links
const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram", followers: "250K" },
  { icon: Twitter, href: "#", label: "Twitter", followers: "89K" },
  { icon: Facebook, href: "#", label: "Facebook", followers: "120K" },
  { icon: Linkedin, href: "#", label: "LinkedIn", followers: "45K" },
];
// Contact Reasons
const contactReasons = [
  { value: "", label: "Select a topic" },
  { value: "order", label: "Order Inquiry" },
  { value: "product", label: "Product Question" },
  { value: "returns", label: "Returns & Exchanges" },
  { value: "sizing", label: "Sizing Help" },
  { value: "technical", label: "Technical Support" },
  { value: "partnership", label: "Business Partnership" },
  { value: "press", label: "Press & Media" },
  { value: "other", label: "Other" },
];
export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "",
    orderNumber: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        reason: "",
        orderNumber: "",
        message: "",
      });
    }, 5000);
  };
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0C0f25] via-[#141833] to-[#0C0f25]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#cca666]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#efdfab]/5 rounded-full blur-[120px]" />
        </div>
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(#cca666 1px, transparent 1px), linear-gradient(90deg, #cca666 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
        {/* Content */}
        <div className="container mx-auto relative z-10 px-4 md:px-6">
          <div
            className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30 mb-6">
              <MessageSquare className="h-4 w-4 text-[#cca666]" />
              <span className="text-sm text-[#efdfab]">Get in Touch</span>
            </div>
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="text-[#efdfab]">We'd Love to </span>
              <span className="gradient-text">Hear From You</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 max-w-2xl mx-auto">
              Have a question, suggestion, or just want to say hello? Our team
              is here to help you with anything you need.
            </p>
          </div>
        </div>
      </section>
      {/* Contact Cards Section */}
      <section className="py-12 -mt-8 relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.href || undefined}
                className={`group relative p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-500 ${
                  item.href ? "cursor-pointer" : "cursor-default"
                } ${
                  hoveredCard === index
                    ? "border-[#cca666]/50 shadow-xl shadow-[#cca666]/10 -translate-y-2"
                    : "hover:border-[#cca666]/30"
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#cca666]/20 to-[#efdfab]/10 border border-[#cca666]/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:from-[#cca666]/30 group-hover:to-[#efdfab]/20">
                  <item.icon className="h-6 w-6 text-[#cca666]" />
                </div>
                {/* Content */}
                <h3 className="text-lg font-semibold text-[#efdfab] mb-1">
                  {item.title}
                </h3>
                <p className="text-[#cca666] font-medium mb-1">
                  {item.details}
                </p>
                <p className="text-sm text-[#efdfab]/50">{item.subtext}</p>
                {/* Arrow for clickable cards */}
                {item.href && (
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="h-5 w-5 text-[#cca666]" />
                  </div>
                )}
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#cca666]/0 to-[#efdfab]/0 group-hover:from-[#cca666]/5 group-hover:to-[#efdfab]/5 transition-all duration-500" />
              </a>
            ))}
          </div>
        </div>
      </section>
      {/* Main Contact Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="order-2 lg:order-1">
              <div className="mb-8">
                <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                  Send a Message
                </span>
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  Contact Form
                </h2>
                <p className="text-[#efdfab]/60">
                  Fill out the form below and we'll get back to you as soon as
                  possible.
                </p>
              </div>
              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-[#efdfab]"
                    >
                      Full Name <span className="text-[#cca666]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="John Doe"
                      className="w-full h-12 px-4 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-[#efdfab]"
                    >
                      Email Address <span className="text-[#cca666]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="john@example.com"
                      className="w-full h-12 px-4 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                    />
                  </div>
                </div>
                {/* Reason & Order Number Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="reason"
                      className="text-sm font-medium text-[#efdfab]"
                    >
                      Topic <span className="text-[#cca666]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="reason"
                        name="reason"
                        value={formData.reason}
                        onChange={handleInputChange}
                        required
                        className="w-full h-12 px-4 pr-10 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20 appearance-none cursor-pointer"
                      >
                        {contactReasons.map((reason) => (
                          <option
                            key={reason.value}
                            value={reason.value}
                            className="bg-[#141833]"
                          >
                            {reason.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#efdfab]/50 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="orderNumber"
                      className="text-sm font-medium text-[#efdfab]"
                    >
                      Order Number{" "}
                      <span className="text-[#efdfab]/50">(optional)</span>
                    </label>
                    <input
                      type="text"
                      id="orderNumber"
                      name="orderNumber"
                      value={formData.orderNumber}
                      onChange={handleInputChange}
                      placeholder="ZYL-XXXXXX"
                      className="w-full h-12 px-4 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20"
                    />
                  </div>
                </div>
                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-[#efdfab]"
                  >
                    Message <span className="text-[#cca666]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl bg-[#141833] border border-[#2a2f4d] text-[#efdfab] placeholder-[#efdfab]/30 transition-all duration-300 focus:outline-none focus:border-[#cca666] focus:ring-2 focus:ring-[#cca666]/20 resize-none"
                  />
                </div>
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="group relative w-full h-14 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <div className="h-5 w-5 border-2 border-[#0C0f25]/30 border-t-[#0C0f25] rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : isSubmitted ? (
                      <>
                        <CheckCircle className="h-5 w-5" />
                        <span>Message Sent Successfully!</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        <span>Send Message</span>
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#efdfab] to-[#cca666] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                </button>
                {/* Privacy Note */}
                <p className="text-xs text-[#efdfab]/40 text-center">
                  By submitting this form, you agree to our{" "}
                  <Link
                    href="/privacy"
                    className="text-[#cca666] hover:underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/terms"
                    className="text-[#cca666] hover:underline"
                  >
                    Terms of Service
                  </Link>
                  .
                </p>
              </form>
            </div>
            {/* Right Column - Map & Social */}
            <div className="order-1 lg:order-2 space-y-8">
              {/* Map */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#2a2f4d] bg-[#1a1f3d]">
                <Image
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop"
                  alt="Our Location"
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25] via-[#0C0f25]/50 to-transparent" />

                {/* Location Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#cca666] rounded-full animate-ping opacity-25" />
                    <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-[#cca666] to-[#efdfab] flex items-center justify-center shadow-lg shadow-[#cca666]/30">
                      <div className="p-1 rounded-full bg-[#0C0f25]">
                      <Image
                        alt="logo"
                        src="/z-logo.jpg"
                        width={50}
                        height={50}
                        className="h-6 w-6 rounded-full"
                      />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Address Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0C0f25]/90 backdrop-blur-xl border border-[#2a2f4d]">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-[#cca666]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#efdfab]">
                        Zylumine Headquarters
                      </h4>
                      <p className="text-sm text-[#efdfab]/60">
                        123 Fashion Avenue, New York, NY 10001
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Social Links */}
              <div className="p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d]">
                <h3 className="text-lg font-semibold text-[#efdfab] mb-4">
                  Follow Us
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="group flex items-center gap-3 p-3 rounded-xl bg-[#141833] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/50 hover:bg-[#cca666]/10"
                    >
                      <div className="h-10 w-10 rounded-lg bg-[#cca666]/10 flex items-center justify-center transition-all duration-300 group-hover:bg-[#cca666]/20">
                        <social.icon className="h-5 w-5 text-[#cca666]" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#efdfab]">
                          {social.label}
                        </div>
                        <div className="text-xs text-[#efdfab]/50">
                          {social.followers} followers
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#cca666]/10 via-[#0C0f25] to-[#efdfab]/10" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#cca666]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#efdfab]/5 rounded-full blur-[150px]" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Image
              alt="logo"
              src="/z-logo.jpg"
              width={50}
              height={50}
              className="h-12 w-12 mx-auto mb-6"
            />
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-lg text-[#efdfab]/60 mb-8">
              Browse our help center for detailed guides, or reach out
              directly—we're always happy to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/faq"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
              >
                Visit Help Center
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
    </div>
  );
}
