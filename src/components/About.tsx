import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { Check, Award, Clock, Heart } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "20+ Years of Excellence",
    description: "Two decades of perfecting authentic Mexican flavors",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    description: "We arrive an hour early to ensure everything is perfect",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Family recipes passed down through generations",
  },
];

const highlights = [
  "Fresh, never frozen ingredients",
  "Authentic family recipes",
  "Professional uniformed staff",
  "All equipment included",
  "Flexible menu options",
  "Bilingual service available",
];

export function About() {
  return (
    <section id="about" className="section-padding bg-[#f8f4e8]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/catering.jpg"
                alt="Professional taco catering setup"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-white rounded-xl shadow-xl p-4 md:p-6 max-w-[200px]">
              <div className="text-4xl md:text-5xl font-display text-[#1a5f3c] mb-1">
                {siteConfig.yearsInBusiness}+
              </div>
              <div className="text-sm text-gray-600">
                Years serving Los Angeles
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#f4d35e] rounded-full -z-10 opacity-60" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#c41e2f] rounded-full -z-10 opacity-40" />
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#1a5f3c]/10 rounded-full px-4 py-2 mb-6">
              <span className="text-[#1a5f3c] text-sm font-semibold uppercase tracking-wide">
                Our Story
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-[#1a5f3c] mb-6">
              Bringing Authentic Mexican Flavors to Your Events
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              For over {siteConfig.yearsInBusiness} years, {siteConfig.name} has been the premier
              taco catering choice in the {siteConfig.serviceArea}. What started as a
              family tradition has grown into a beloved catering service, bringing
              joy to thousands of events.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe great food brings people together. That&apos;s why we use only
              the freshest ingredients and time-honored recipes to create tacos that
              taste like they came straight from Mexico.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#1a5f3c] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow"
                >
                  <feature.icon className="w-8 h-8 text-[#c41e2f] mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-1 text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
