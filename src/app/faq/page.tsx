"use client";
import { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Package,
  CreditCard,
  Truck,
  RotateCcw,
  Headphones,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

// FAQ Items
const faqItems = [
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 5-7 business days. Express shipping is available for 2-3 business day delivery. International orders may take 10-14 business days.",
    icon: Truck,
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for all unworn items with original tags. Returns are free for US customers. International returns may incur shipping costs.",
    icon: RotateCcw,
  },
  {
    question: "How does AI styling work?",
    answer:
      "Our AI analyzes your style preferences, body measurements, and past purchases to curate personalized recommendations. The more you interact, the smarter it gets!",
    icon: Sparkles,
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are secured with SSL encryption.",
    icon: CreditCard,
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order ships, you'll receive an email with a tracking number. You can also track your order in your account dashboard or on our Track Order page.",
    icon: Package,
  },
];

const page = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#141833]/50 via-[#0C0f25] to-[#0C0f25]">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#cca666] text-sm font-medium tracking-wider uppercase mb-2 block">
            Common Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-[#efdfab]/60 max-w-2xl mx-auto">
            Find quick answers to the most common questions about orders,
            shipping, and more.
          </p>
        </div>
        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
                expandedFaq === index
                  ? "bg-[#1a1f3d] border-[#cca666]/30 shadow-lg shadow-[#cca666]/5"
                  : "bg-[#1a1f3d]/50 border-[#2a2f4d] hover:border-[#cca666]/20"
              }`}
            >
              <button
                onClick={() =>
                  setExpandedFaq(expandedFaq === index ? null : index)
                }
                className="w-full flex items-center gap-4 p-5 text-left"
              >
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    expandedFaq === index ? "bg-[#cca666]/20" : "bg-[#141833]"
                  }`}
                >
                  <item.icon
                    className={`h-5 w-5 transition-colors duration-300 ${
                      expandedFaq === index
                        ? "text-[#cca666]"
                        : "text-[#efdfab]/50"
                    }`}
                  />
                </div>
                <span
                  className={`flex-1 font-medium transition-colors duration-300 ${
                    expandedFaq === index
                      ? "text-[#efdfab]"
                      : "text-[#efdfab]/80"
                  }`}
                >
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-[#cca666] transition-transform duration-300 ${
                    expandedFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  expandedFaq === index
                    ? "max-h-48 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-5 pb-5 pl-[4.5rem]">
                  <p className="text-[#efdfab]/60 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Help */}
        <div className="max-w-xl mx-auto mt-10">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#cca666]/10 to-[#efdfab]/5 border border-[#cca666]/20">
            <div className="flex flex-col items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
                <Headphones className="h-6 w-6 text-[#cca666]" />
              </div>
              <div className="flex items-center justify-center flex-col">
                <h3 className="text-lg font-semibold text-[#efdfab] mb-1 text-center">
                  Need Immediate Help?
                </h3>
                <p className="text-sm text-[#efdfab]/60 mb-3 text-center">
                  Our customer support team is available for live chat during
                  business hours.
                </p>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#cca666] text-[#0C0f25] font-medium text-sm transition-all duration-300 hover:bg-[#efdfab]">
                  <MessageSquare className="h-4 w-4" />
                  Start Live Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
