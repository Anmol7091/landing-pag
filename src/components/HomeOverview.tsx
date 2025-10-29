import React, { useState, useRef, useEffect } from "react";
import type { RefObject } from "react";

import TestimonialStats from "./TestimonialStats";
import PricingSection from "./PricingSection";

import FAQ from "./FAQ";
import Footer from "./Footer";
import ManagementFeaturesAdvanced from "./ManagementFeatures";

import Pricing2 from "./PricingHighlights";

const CompanyIcon: React.FC = () => (
  // Example using SVG, replace with your actual icon SVG path data or img tag
  <svg
    className="w-5 h-5 text-white"
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Use the path data for the icon from your image_30a760.png */}
    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 16.5 V4.101l-4.106 1.173a1 1 0 00-.788 1.169l7 14a1 1 0 001.788 0l7-14a1 1 0 00-1.169-1.409l-5 1.429A1 1 0 0011 16.5V4.101l4.106-1.173a1 1 0 00.788-1.169l-7-14z"></path>{" "}
    {/* Example path, replace if needed */}
  </svg>
);

// ✅ Types
interface Tab {
  id: string;
  label: string;
  icon: string;
}

interface Industry {
  id: number;
  name: string;
  description: string;
  icon: string;
  isHighlighted: boolean;
}

// interface TabContent {
//   title: string;
//   description: string;
//   features: string[];
// }

const HomeOverview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("online-presence");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const tabs: Tab[] = [
    { id: "online-presence", label: "🌐 Online Presence", icon: "🌐" },
    {
      id: "customer-acquisition",
      label: "🎯 Customer Acquisition",
      icon: "🎯",
    },
    { id: "operations", label: "📊 Operations", icon: "📊" },
    { id: "growth-expansion", label: "🚀 Growth & Expansion", icon: "🚀" },
    { id: "analytics", label: "📈 Analytics", icon: "📈" },
  ];

  const industries: Industry[] = [
    {
      id: 1,
      name: "Manufacturing",
      description:
        "Streamline daily activities and stay organized effortlessly",
      icon: "🏭",
      isHighlighted: true,
    },
    {
      id: 2,
      name: "Healthcare",
      description: "Enhance patient care and medical operations",
      icon: "🏥",
      isHighlighted: false,
    },
    {
      id: 3,
      name: "Technology",
      description: "Scale tech solutions and innovation processes",
      icon: "💻",
      isHighlighted: false,
    },
    {
      id: 4,
      name: "Retail",
      description: "Optimize sales and customer experience",
      icon: "🛍️",
      isHighlighted: false,
    },
    {
      id: 5,
      name: "Food & Beverage",
      description: "Manage supply chain and quality control",
      icon: "🍽️",
      isHighlighted: false,
    },
    {
      id: 6,
      name: "Construction",
      description: "Streamline project management and workflows",
      icon: "🏗️",
      isHighlighted: false,
    },
    {
      id: 7,
      name: "Education",
      description: "Transform learning and administrative processes",
      icon: "🎓",
      isHighlighted: false,
    },
  ];

  const infiniteIndustries = [...industries, ...industries, ...industries];

  // ✅ Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex + 1 >= industries.length ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [industries.length]);

  // ✅ Smooth scroll
  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = 320; // w-80 = 320px
      const offset = currentIndex * cardWidth;
      scrollRef.current.scrollTo({ left: offset, behavior: "smooth" });
    }
  }, [currentIndex]);

  // ✅ Function to get content based on active tab
  // const getTabContent = (tabId: string): TabContent => {
  //   switch (tabId) {
  //     case "online-presence":
  //       return {
  //         title: "Your business headquarters on the web",
  //         description:
  //           "Complete profile with products, services, team, certifications, and portfolio. SEO-optimized so customers find you on Google. Updates reflect everywhere instantly — no website maintenance costs.",
  //         features: [
  //           "✓ Replace traditional website",
  //           "✓ Mobile-optimized for WhatsApp sharing",
  //           "✓ Embed in email signatures, invoices, social bios",
  //         ],
  //       };
  //     case "customer-acquisition":
  //       return {
  //         title: "Attract and convert prospects",
  //         description:
  //           "Advanced lead generation tools and customer acquisition strategies to grow your business.",
  //         features: [
  //           "✓ Lead capture forms",
  //           "✓ Automated follow-ups",
  //           "✓ Conversion tracking",
  //         ],
  //       };
  //     case "operations":
  //       return {
  //         title: "Streamline your operations",
  //         description:
  //           "Manage your business operations efficiently with our comprehensive tools.",
  //         features: [
  //           "✓ Order management",
  //           "✓ Inventory tracking",
  //           "✓ Process automation",
  //         ],
  //       };
  //     case "growth-expansion":
  //       return {
  //         title: "Scale your business",
  //         description:
  //           "Tools and insights to help you expand and grow your business reach.",
  //         features: [
  //           "✓ Market analysis",
  //           "✓ Growth strategies",
  //           "✓ Performance metrics",
  //         ],
  //       };
  //     case "analytics":
  //       return {
  //         title: "Data-driven insights",
  //         description:
  //           "Comprehensive analytics to understand your business performance.",
  //         features: [
  //           "✓ Real-time reporting",
  //           "✓ Customer insights",
  //           "✓ ROI tracking",
  //         ],
  //       };
  //     default:
  //       return {
  //         title: "Your business headquarters on the web",
  //         description:
  //           "Complete profile with products, services, team, certifications, and portfolio.",
  //         features: [
  //           "✓ Professional presence",
  //           "✓ Easy management",
  //           "✓ Growth tools",
  //         ],
  //       };
  //   }
  // };

  // const currentContent = getTabContent(activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Container */}
      <div className="container mx-auto max-w-6xl px-4">
        <section className="py-8 sm:py-12">
          <div className="text-center mb-8 lg:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Grow Your{" "}
              <span className="text-blue-600 block sm:inline">
                Manufacturing
              </span>
              <br className="hidden sm:block" /> Business Online
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-12 max-w-xs sm:max-w-2xl lg:max-w-3xl mx-auto px-4 sm:px-0">
              Get new customers, manage visibility, inquiries, and business
              opportunities from one place — a complete suite to power your
              online business growth.
            </p>

            <div className="max-w-sm sm:max-w-md lg:max-w-lg mx-auto mb-8">
              <div className="bg-white rounded-lg shadow-md p-2 flex items-center space-x-2 w-full max-w-lg md:max-w-xl lg:max-w-2xl">
                {/* Input Section (Icon, Static text, Input field) */}
                <div className="flex-1 flex items-center border border-gray-200 rounded-md py-2 px-3">
                  {/* Icon container */}
                  <div className="bg-gray-900 p-2 rounded-md mr-3 shrink-0">
                    {" "}
                    {/* Adjusted margin */}
                    <CompanyIcon />
                  </div>

                  {/* Static text */}
                  <span className="text-gray-800 font-medium whitespace-nowrap">
                    {" "}
                    {/* Darker text */}
                    onex.com/
                  </span>

                  {/* Actual Input Field */}
                  <input
                    type="text"
                    placeholder="company_name"
                    // Removed internal border, made bg transparent, remove focus ring
                    className="flex-1 w-full bg-transparent border-none focus:outline-none focus:ring-0 text-gray-800 placeholder-gray-400 pl-1"
                  />
                  <button className="bg-gray-900 text-white font-semibold px-5 py-3 rounded-md hover:bg-gray-800 transition whitespace-nowrap shrink-0">
                  {" "}
                  {/* Adjusted padding */}
                  List your business - FREE
                </button>
                </div>

                {/* Button */}
                
              </div>

              <p className="text-xs sm:text-sm text-gray-500 mt-2 px-2 sm:px-0">
                Ready in 5 minutes. 2,500+ businesses already growing
              </p>

              <button type="button" className="bg-white hover:bg-gray-100 text-black font-semibold py-2 px-4 border border-gray-400 rounded-2xl shadow">Visit the business directory</button>

              {/* <a
                href="#"
                className="text-blue-600 text-xs sm:text-sm underline hover:no-underline"
              >
                Visit the business directory
              </a> */}
            </div>
          </div>

          {/* AI Button */}
          <div className="flex justify-center mb-8">
            <button className="relative inline-flex h-12 overflow-hidden rounded-full p-px focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="inline-flex h-full w-full items-center justify-center rounded-2xl bg-white px-6 py-1 text-sm font-medium text-black backdrop-blur-3xl">
                All-in-one AI powered suite
              </span>
            </button>
          </div>

          {/* Dashboard Preview */}
          <div className="flex justify-center mb-8">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <img
                src="./image.png"
                alt="Business Dashboard Preview"
                className="w-full h-auto object-cover"
                style={{ maxHeight: "600px" }}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Business Suite Section */}
      <div className="flex justify-center mb-8">
        <button className="relative inline-flex h-12 overflow-hidden rounded-full p-px focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
          <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-white px-6 py-1 text-sm font-medium text-black backdrop-blur-3xl">
            All-in-one AI powered suite
          </span>
        </button>
      </div>
      <div className="container mx-auto ">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              One Powerful Suite, Built To Handle Every Part Of Your Online
              Business Growth
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              EC OneX brings all your growth pillars into one simple platform —
              from building your presence to converting and retaining customers.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Dynamic Content */}
          <div className="grid lg:grid-span-2 gap-12 items-center ">
            <div className="flex justify-center mb-8">
              <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
                <img
                  src="./business.png"
                  alt="Business Dashboard Preview"
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: "600px" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industries Carousel */}
      <div className="bg-gray-50 py-16 overflow-hidden">
        <div className="container mx-auto max-w-6xl px-4 mb-12">
          <div className="flex justify-center mb-8">
            <div className="bg-blue-100  px-6 py-2 rounded-full text-sm font-medium">
              Industries We Serve
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-8">
            Built For Every Industry To Drive Digital Growth
          </h2>
        </div>

        {/* Auto-scroll cards */}
        <div
          ref={scrollRef as RefObject<HTMLDivElement>}
          className="flex space-x-6 overflow-x-hidden px-6 mb-12"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
          onMouseEnter={() => setCurrentIndex(currentIndex)}
        >
          {infiniteIndustries.map((industry, index) => (
            <div
              key={`${industry.id}-${index}`}
              className={`shrink-0 w-80 bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 ${
                industry.isHighlighted && index % industries.length === 0
                  ? "ring-2 ring-blue-500 transform scale-105"
                  : "hover:scale-105"
              }`}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">{industry.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {industry.name}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center space-x-2 mb-8">
          {industries.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index ? "bg-blue-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
        {/* Bottom CTA Section - Centered */}
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row justify-between items-center bg-white rounded-2xl p-8 shadow-lg">
            <div className="mb-6 md:mb-0">
              <p className="text-lg text-gray-700">
                EC OneX powers industries across manufacturing, technology, and
                trade — helping every business move from offline operations to
                digital growth.
              </p>
            </div>
            <div>
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold flex items-center space-x-2">
                <span>List your business for FREE</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className="mb-10 md:mb-0 py-10 px-35">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <img
                src="./image2.png"
                alt="Business Dashboard Preview"
                className="w-full h-auto object-cover"
                style={{ maxHeight: "600px" }}
              />
            </div>
          </div>
          <div className="mb-10 md:mb-0 py-10 px-35">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <img
                src="./image3.png"
                alt="Business Dashboard Preview"
                className="w-full h-auto object-cover"
                style={{ maxHeight: "600px" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Components */}
      <ManagementFeaturesAdvanced />
      <TestimonialStats />
      <PricingSection />
      <Pricing2 />

      <FAQ />
      <Footer />
    </div>
  );
};

export default HomeOverview;
