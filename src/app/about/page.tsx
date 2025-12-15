"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Target,
  Heart,
  Leaf,
  Users,
  Award,
  Globe,
  Zap,
  CheckCircle,
  Play,
  Quote,
  ChevronRight,
  Star,
  TrendingUp,
  Shield,
  Rocket,
} from "lucide-react";
// Team Members Data
const teamMembers = [
  {
    id: 1,
    name: "Alexandra Chen",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    bio: "Former fashion director at Vogue with 15 years of industry experience.",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    id: 2,
    name: "Marcus Williams",
    role: "Head of AI & Technology",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bio: "Ex-Google engineer passionate about merging fashion with AI innovation.",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    id: 3,
    name: "Sofia Rodriguez",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    bio: "Award-winning designer known for sustainable luxury collections.",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    id: 4,
    name: "James Park",
    role: "Head of Sustainability",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    bio: "Environmental scientist dedicated to revolutionizing fashion's impact.",
    social: { twitter: "#", linkedin: "#" },
  },
];
// Company Values
const values = [
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Every decision we make starts with our customers. Your satisfaction is our ultimate measure of success.",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "We're committed to ethical fashion. From sourcing to shipping, we minimize our environmental footprint.",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Zap,
    title: "Innovation",
    description:
      "We leverage cutting-edge AI to revolutionize how you discover and experience fashion.",
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    icon: Users,
    title: "Inclusivity",
    description:
      "Fashion is for everyone. We celebrate diversity in all our designs, sizes, and representations.",
    color: "from-blue-500/20 to-cyan-500/20",
  },
];
// Milestones
const milestones = [
  {
    year: "2019",
    title: "The Beginning",
    description:
      "Zylumine was founded with a vision to transform fashion retail.",
  },
  {
    year: "2020",
    title: "AI Integration",
    description: "Launched our proprietary AI styling engine.",
  },
  {
    year: "2021",
    title: "Global Expansion",
    description: "Expanded to 50+ countries worldwide.",
  },
  {
    year: "2022",
    title: "Sustainability Pledge",
    description: "Achieved carbon-neutral operations.",
  },
  {
    year: "2023",
    title: "1 Million Customers",
    description: "Celebrated our growing community milestone.",
  },
  {
    year: "2024",
    title: "Future Forward",
    description: "Launching AR try-on and personalized collections.",
  },
];
// Stats
const stats = [
  { value: "1M+", label: "Happy Customers", icon: Users },
  { value: "50+", label: "Countries", icon: Globe },
  { value: "98%", label: "Satisfaction Rate", icon: Star },
  { value: "500+", label: "Styles", icon: Award },
];
export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeValue, setActiveValue] = useState(0);
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    // Auto-rotate values
    const interval = setInterval(() => {
      setActiveValue((prev) => (prev + 1) % values.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop"
            alt="Zylumine Story"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0f25] via-[#0C0f25]/90 to-[#0C0f25]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25] via-transparent to-transparent" />
        </div>
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[#cca666]/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        {/* Content */}
        <div className="container mx-auto relative z-10 px-4 md:px-6 py-20">
          <div
            className={`max-w-3xl transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cca666]/20 border border-[#cca666]/30 mb-6">
              <div className="p-0.5 rounded-full bg-[#0C0f25]">
                <Image
                  alt="logo"
                  src="/z-logo.jpg"
                  width={50}
                  height={50}
                  className="h-4 w-4 rounded-full"
                />
              </div>
              <span className="text-sm text-[#efdfab]">Our Story</span>
            </div>
            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-[#efdfab]">Redefining </span>
              <span className="gradient-text">Fashion</span>
              <br />
              <span className="text-[#efdfab]">Through </span>
              <span className="gradient-text">Innovation</span>
            </h1>
            {/* Description */}
            <p className="text-lg md:text-xl text-[#efdfab]/70 mb-8 max-w-2xl leading-relaxed">
              At Zylumine, we believe fashion should be personal, sustainable,
              and accessible. We're on a mission to transform how the world
              experiences style through the power of artificial intelligence.
            </p>
            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">Explore Collection</span>
                <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                onClick={() => setVideoPlaying(true)}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10 hover:border-[#cca666]"
              >
                <div className="h-10 w-10 rounded-full bg-[#cca666]/20 flex items-center justify-center group-hover:bg-[#cca666]/30 transition-colors">
                  <Play className="h-4 w-4 text-[#cca666] ml-0.5" />
                </div>
                <span>Watch Our Story</span>
              </button>
            </div>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-[#efdfab]/50 tracking-widest uppercase">
              Discover More
            </span>
            <div className="h-12 w-6 rounded-full border border-[#cca666]/30 flex items-start justify-center p-2">
              <div className="h-2 w-1 bg-[#cca666] rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-16 bg-[#141833] border-y border-[#2a2f4d] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#cca666]/5 via-transparent to-[#cca666]/5" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-[#cca666]/10 border border-[#cca666]/20 mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#cca666]/20">
                  <stat.icon className="h-7 w-7 text-[#cca666]" />
                </div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-[#efdfab]/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Mission Section */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#cca666]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#efdfab]/5 rounded-full blur-[120px]" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#2a2f4d] group">
                    <Image
                      src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=500&fit=crop"
                      alt="Fashion Design"
                      width={400}
                      height={500}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden border border-[#2a2f4d] group">
                    <Image
                      src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=400&fit=crop"
                      alt="Sustainable Fashion"
                      width={400}
                      height={400}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square rounded-2xl overflow-hidden border border-[#2a2f4d] group">
                    <Image
                      src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=400&fit=crop"
                      alt="AI Technology"
                      width={400}
                      height={400}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#2a2f4d] group">
                    <Image
                      src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop"
                      alt="Fashion Forward"
                      width={400}
                      height={500}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 md:bottom-8 md:right-8 p-6 rounded-2xl bg-[#0C0f25]/95 backdrop-blur-xl border border-[#cca666]/30 shadow-xl animate-float">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#cca666] to-[#efdfab] flex items-center justify-center">
                    <div className="p-0.5 rounded-full bg-[#0C0f25]">
                      <Image
                        alt="logo"
                        src="/z-logo.jpg"
                        width={50}
                        height={50}
                        className="h-7 w-7 rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold gradient-text">
                      5+ Years
                    </div>
                    <div className="text-sm text-[#efdfab]/60">
                      of Innovation
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Content */}
            <div className="space-y-8">
              <div>
                <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
                  Our Mission
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                  <span className="gradient-text">Fashion That</span>
                  <br />
                  <span className="text-[#efdfab]">Understands You</span>
                </h2>
                <p className="text-lg text-[#efdfab]/70 leading-relaxed text-justify">
                  We started Zylumine with a simple belief: everyone deserves
                  access to personalized fashion advice. Our AI-powered platform
                  learns your unique style, body type, and preferences to curate
                  a shopping experience that feels like having your own personal
                  stylist.
                </p>
              </div>
              {/* Features */}
              <div className="space-y-4">
                {[
                  {
                    icon: Zap,
                    text: "AI-powered personalized recommendations",
                  },
                  { icon: Leaf, text: "100% sustainable and ethical sourcing" },
                  { icon: Shield, text: "Quality guaranteed on every piece" },
                  {
                    icon: Rocket,
                    text: "Fast, carbon-neutral shipping worldwide",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#1a1f3d]/50 border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/30 hover:bg-[#1a1f3d]"
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#cca666]/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-[#cca666]" />
                    </div>
                    <span className="text-[#efdfab]/80">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Values Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-[#141833]/50 via-[#0C0f25] to-[#141833]/50">
        <div className="container mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-[#efdfab]/60 max-w-2xl mx-auto">
              These principles guide everything we do, from product design to
              customer service.
            </p>
          </div>
          {/* Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl bg-[#1a1f3d] border transition-all duration-500 cursor-pointer ${
                  activeValue === index
                    ? "border-[#cca666]/50 shadow-xl shadow-[#cca666]/10 scale-105"
                    : "border-[#2a2f4d] hover:border-[#cca666]/30"
                }`}
                onMouseEnter={() => setActiveValue(index)}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <div className="h-14 w-14 rounded-xl bg-[#cca666]/10 border border-[#cca666]/20 flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#cca666]/20">
                    <value.icon className="h-7 w-7 text-[#cca666]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#efdfab] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[#efdfab]/60 leading-relaxed">
                    {value.description}
                  </p>
                </div>
                {/* Active Indicator */}
                {activeValue === index && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-1 w-12 bg-gradient-to-r from-[#cca666] to-[#efdfab] rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Timeline Section */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text">
              Milestones & Achievements
            </h2>
          </div>
          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#cca666] via-[#cca666]/50 to-transparent" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-[#cca666] border-4 border-[#0C0f25] z-10" />
                  {/* Content */}
                  <div
                    className={`flex-1 ml-12 md:ml-0 ${
                      index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                    }`}
                  >
                    <div
                      className={`inline-block p-6 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-300 hover:border-[#cca666]/30 hover:shadow-lg hover:shadow-[#cca666]/5 ${
                        index % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                    >
                      <div className="text-[#cca666] font-bold text-lg mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold text-[#efdfab] mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-[#efdfab]/60">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section className="py-20 md:py-28 bg-[#141833]/50">
        <div className="container mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
              Meet The Team
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4">
              The Minds Behind Zylumine
            </h2>
            <p className="text-lg text-[#efdfab]/60 max-w-2xl mx-auto">
              A diverse team of fashion experts, technologists, and dreamers
              united by a passion for innovation.
            </p>
          </div>
          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={member.id}
                className="group relative"
                onMouseEnter={() => setHoveredMember(member.id)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#1a1f3d] border border-[#2a2f4d] transition-all duration-500 group-hover:border-[#cca666]/30">
                  {/* Image */}
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0f25] via-[#0C0f25]/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div
                      className={`transition-all duration-500 ${
                        hoveredMember === member.id
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0"
                      }`}
                    >
                      <p className="text-sm text-[#efdfab]/80 mb-4">
                        {member.bio}
                      </p>
                    </div>
                    <h3 className="text-xl font-bold text-[#efdfab] mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[#cca666] text-sm">{member.role}</p>
                  </div>
                  {/* Sparkle Effect */}
                  <div
                    className={`absolute top-4 right-4 transition-all duration-300 ${
                      hoveredMember === member.id
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-50"
                    }`}
                  >
                    <div className="p-0.5 rounded-full bg-[#0C0f25]">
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
            ))}
          </div>
        </div>
      </section>
      {/* Quote Section */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#cca666]/5 rounded-full blur-[150px]" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Quote className="h-16 w-16 text-[#cca666]/30 mx-auto mb-8" />
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium text-[#efdfab] leading-relaxed mb-8">
              "Fashion is not just about clothes—it's about expressing who you
              are and who you want to become. At Zylumine, we're building
              technology that understands this deeply personal journey."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-[#cca666]/30">
                <Image
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop"
                  alt="Founder & CEO"
                  width={64}
                  height={64}
                  className="object-cover"
                />
              </div>
              <div className="text-left">
                <div className="font-semibold text-[#efdfab]">
                  ODEKPE BLESSING M.E
                </div>
                <div className="text-sm text-[#cca666]">Founder & CEO</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-[#141833]/50 to-[#0C0f25]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative max-w-4xl mx-auto">
            {/* Card */}
            <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-[#1a1f3d] to-[#141833] border border-[#2a2f4d] overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#cca666]/10 rounded-full blur-[100px]" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#efdfab]/5 rounded-full blur-[80px]" />
              <div className="relative z-10 text-center">
                <Image
                  alt='logo'
                  src='/z-logo.jpg'
                  width={50}
                  height={50}
                  className="h-12 w-12 mx-auto mb-6 rounded-full"
                />
                {/* <Sparkles className="h-12 w-12 text-[#cca666] mx-auto mb-6" /> */}
                <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                  Ready to Transform Your Style?
                </h2>
                <p className="text-lg text-[#efdfab]/70 mb-8 max-w-xl mx-auto">
                  Join over 1 million customers who have discovered their
                  perfect style with Zylumine's AI-powered platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/products"
                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30"
                  >
                    Start Shopping
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#cca666]/50 text-[#efdfab] font-semibold transition-all duration-300 hover:bg-[#cca666]/10 hover:border-[#cca666]"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Video Modal */}
      {videoPlaying && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0f25]/95 backdrop-blur-xl"
          onClick={() => setVideoPlaying(false)}
        >
          <div className="relative w-full max-w-4xl aspect-video mx-4">
            <div className="absolute inset-0 rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] flex items-center justify-center">
              <div className="text-center">
                <Play className="h-16 w-16 text-[#cca666] mx-auto mb-4" />
                <p className="text-[#efdfab]/60">Video player placeholder</p>
                <p className="text-sm text-[#efdfab]/40 mt-2">
                  Click anywhere to close
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
