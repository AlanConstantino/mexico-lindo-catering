import Link from "next/link";
import { XCircle, ArrowLeft, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export const metadata = {
  title: `Booking Cancelled | ${siteConfig.name}`,
};

export default function BookingCancelPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Cancel Icon */}
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle size={48} className="text-red-600" />
          </div>

          <h1 className="text-3xl font-display text-gray-800 mb-4">
            Payment Cancelled
          </h1>

          <p className="text-gray-600 mb-6">
            Your booking was not completed. No charges have been made to your
            card. Your selected date is still available.
          </p>

          {/* Options */}
          <div className="space-y-4 mb-6">
            <Link
              href="/booking"
              className="flex items-center justify-center gap-2 w-full bg-[#006341] text-white py-3 rounded-lg font-medium hover:bg-[#004d31] transition-colors"
            >
              <ArrowLeft size={20} />
              Try Again
            </Link>

            <Link
              href="/"
              className="block w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Return Home
            </Link>
          </div>

          {/* Contact Option */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-600 mb-2">
              Prefer to book by phone? We&apos;re happy to help!
            </p>
            <a
              href={`tel:${siteConfig.phones[0].replace(/[^0-9]/g, "")}`}
              className="flex items-center justify-center gap-2 text-[#006341] font-semibold hover:underline"
            >
              <Phone size={18} />
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          {siteConfig.name} - {siteConfig.serviceArea}
        </p>
      </div>
    </div>
  );
}
