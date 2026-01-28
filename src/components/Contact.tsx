import Link from "next/link";
import { Phone, Mail, CreditCard } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-display text-center text-[#006341] mb-4">
          Book Your Event
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Ready to book our catering services? Book online or give us a call!
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Book Online */}
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-[#006341] rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-display text-[#006341] mb-4">
              Book Online
            </h3>
            <p className="text-gray-600 mb-6">
              Select your date, package, and pay your deposit securely online.
            </p>
            <Link
              href="/booking"
              className="inline-block bg-[#ce1126] text-white px-8 py-3 rounded-md font-medium hover:bg-[#a50e1f] transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Call Us */}
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-[#006341] rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-display text-[#006341] mb-4">
              Call Us
            </h3>
            <p className="text-gray-600 mb-6">
              Prefer to speak with someone? We&apos;re happy to help!
            </p>
            <div className="space-y-2">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                  className="block text-xl font-semibold text-[#006341] hover:text-[#004d31] transition-colors"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            We Accept
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {siteConfig.paymentMethods.map((method) => (
              <span
                key={method}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
