"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Packages" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className={`font-display text-xl sm:text-2xl transition-colors duration-300 ${
                isScrolled ? "text-[#1a5f3c]" : "text-white"
              }`}
            >
              {siteConfig.name}
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isScrolled
                      ? "text-gray-700 hover:text-[#1a5f3c] hover:bg-[#1a5f3c]/5"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${siteConfig.phones[0].replace(/[^0-9]/g, "")}`}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  isScrolled
                    ? "text-gray-600 hover:text-[#1a5f3c]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">{siteConfig.phones[0]}</span>
              </a>
              <Link
                href="#contact"
                className={`group flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                  isScrolled
                    ? "bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:-translate-y-0.5"
                    : "bg-white text-[#1a5f3c] hover:bg-[#f59e0b] hover:text-white"
                }`}
              >
                Book Now
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <span className="font-display text-lg text-[#1a5f3c]">Menu</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4">
            <div className="space-y-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between p-3 rounded-xl text-gray-700 hover:bg-[#1a5f3c]/5 hover:text-[#1a5f3c] transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="font-medium">{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </a>
              ))}
            </div>

            {/* Contact Info */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Contact Us
              </p>
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-center gap-3 p-3 rounded-xl text-gray-600 hover:bg-[#1a5f3c]/5 hover:text-[#1a5f3c] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">{phone}</span>
                </a>
              ))}
            </div>

            {/* Book Now Button */}
            <div className="mt-6">
              <Link
                href="#contact"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white font-semibold shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Your Event
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
