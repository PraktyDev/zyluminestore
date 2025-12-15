import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/toaster";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: {
    default: "Zylumine Store | AI-Powered Fashion",
    template: "%s | Zylumine Store",
  },
  description: "Experience the future of fashion shopping with Zylumine. AI-curated outfits, smart sizing, and premium collection.",
  keywords: ["fashion", "ai shopping", "clothing", "smart sizing", "zylumine"],
  authors: [{ name: "Zylumine Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zyluminestore.com",
    title: "Zylumine Store | AI-Powered Fashion",
    description: "Experience the future of fashion shopping with Zylumine.",
    siteName: "Zylumine Store",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zylumine Store",
    description: "AI-Powered Fashion E-commerce",
    creator: "@zylumine",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#0C0f25] text-[#efdfab] selection:bg-[#cca666]/30`}
      >
        {/* Ambient Background Effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {/* Gradient Orbs */}
          <div className="absolute top-0 -left-40 w-80 h-80 bg-[#cca666]/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute top-1/3 -right-40 w-96 h-96 bg-[#efdfab]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-[#cca666]/8 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 page-transition">
            {children}
          </main>
          <Footer />
        </div>
        
        {/* <ChatBot /> */}
        <Toaster />
      </body>
    </html>
  );
}
