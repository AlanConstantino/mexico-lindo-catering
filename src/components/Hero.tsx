"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Star, Users, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const stats = [
  { icon: Star, value: "20+", label: "Years Experience" },
  { icon: Users, value: "10k+", label: "Happy Guests" },
  { icon: Calendar, value: "500+", label: "Events Catered" },
];

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/tacos-hero.jpg"
          alt="Delicious tacos spread"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-20 pb-32">
        <div className="max-w-5xl mx-auto px-4 text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-2 h-2 bg-[#f4d35e] rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Serving {siteConfig.serviceArea}
            </span>
          </div>

          {/* Heading */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display text-white mb-4 transition-all duration-700 delay-100 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {siteConfig.name}
          </h1>

          {/* Tagline */}
          <p
            className={`text-xl sm:text-2xl md:text-3xl text-[#f4d35e] italic mb-6 transition-all duration-700 delay-200 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {siteConfig.tagline}
          </p>

          {/* Description */}
          <p
            className={`text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Authentic Mexican taco catering that brings the fiesta to your event.
            Fresh ingredients, traditional recipes, unforgettable flavors.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-700 delay-400 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link
              href="/booking"
              className="group inline-flex items-center justify-center gap-2 bg-[#c41e2f] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#9a1724] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Book Your Event
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#1a5f3c] transition-all duration-300"
            >
              View Packages
            </a>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto transition-all duration-700 delay-500 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-3 rounded-lg bg-white/5 backdrop-blur-sm"
              >
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#f4d35e] mx-auto mb-1" />
                <div className="text-xl sm:text-2xl font-display text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#about"
          className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
        >
          <span className="text-sm mb-2">Discover More</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#f8f4e8"
          />
        </svg>
      </div>
    </section>
  );
}
