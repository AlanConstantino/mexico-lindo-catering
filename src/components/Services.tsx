import Link from "next/link";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency } from "@/lib/utils";
import { Check, Clock, Users, Utensils, ArrowRight } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#1a5f3c]/10 rounded-full px-4 py-2 mb-6">
            <Utensils className="w-4 h-4 text-[#1a5f3c]" />
            <span className="text-[#1a5f3c] text-sm font-semibold uppercase tracking-wide">
              Catering Packages
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-[#1a5f3c] mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-4">
            {menuConfig.setupInfo}
          </p>
          <p className="text-[#c41e2f] font-medium">
            Need more time? Additional hours available at{" "}
            {formatCurrency(menuConfig.extraHourRate)}/hour
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {menuConfig.packages.map((pkg, pkgIndex) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl overflow-hidden ${
                pkgIndex === 1 ? "lg:translate-y-8" : ""
              }`}
            >
              {/* Popular Badge */}
              {pkgIndex === 1 && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-[#f4d35e] text-[#1a5f3c] text-xs font-bold uppercase px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Card */}
              <div
                className={`h-full border-2 rounded-2xl overflow-hidden transition-all hover:shadow-xl ${
                  pkgIndex === 1
                    ? "border-[#1a5f3c] shadow-lg"
                    : "border-gray-200"
                }`}
              >
                {/* Header */}
                <div
                  className={`p-6 ${
                    pkgIndex === 1
                      ? "bg-[#1a5f3c] text-white"
                      : "bg-[#f8f4e8]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Clock
                      className={`w-6 h-6 ${
                        pkgIndex === 1 ? "text-[#f4d35e]" : "text-[#1a5f3c]"
                      }`}
                    />
                    <h3 className="text-2xl font-display">{pkg.name}</h3>
                  </div>
                  <p
                    className={`${
                      pkgIndex === 1 ? "text-white/80" : "text-gray-600"
                    }`}
                  >
                    {pkg.description}
                  </p>
                </div>

                {/* Pricing Tiers */}
                <div className="p-6">
                  <div className="space-y-3">
                    {pkg.tiers.map((tier, index) => (
                      <div
                        key={tier.guests}
                        className={`flex items-center justify-between p-4 rounded-xl transition-colors ${
                          index % 2 === 0
                            ? "bg-gray-50 hover:bg-[#f8f4e8]"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-gray-400" />
                          <span className="font-medium">
                            Up to {tier.guests} guests
                          </span>
                        </div>
                        <span className="text-2xl font-display text-[#c41e2f]">
                          {formatCurrency(tier.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Link
                    href="/booking"
                    className={`mt-6 w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold transition-all ${
                      pkgIndex === 1
                        ? "bg-[#c41e2f] text-white hover:bg-[#9a1724]"
                        : "bg-[#1a5f3c] text-white hover:bg-[#0d3d26]"
                    }`}
                  >
                    Book This Package
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* What's Included */}
        <div className="bg-[#f8f4e8] rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-display text-[#1a5f3c] mb-2">
              Every Package Includes
            </h3>
            <p className="text-gray-600">
              No hidden fees. Everything you need for a perfect taco experience.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {menuConfig.included.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#1a5f3c] flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          {/* Note about meats */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 bg-[#f4d35e]/30 rounded-full px-6 py-3">
              <Utensils className="w-5 h-5 text-[#1a5f3c]" />
              <span className="text-[#1a5f3c] font-medium">
                Choose any {menuConfig.meatsIncluded} meats from our delicious
                selection
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
