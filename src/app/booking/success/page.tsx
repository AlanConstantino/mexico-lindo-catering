import Link from "next/link";
import { CheckCircle, Calendar, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export const metadata = {
  title: `Booking Confirmed | ${siteConfig.name}`,
};

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-display text-[#006341] mb-4">
            Booking Confirmed!
          </h1>

          <p className="text-gray-600 mb-6">
            Thank you for booking with {siteConfig.name}. Your deposit has been
            received and your event is confirmed.
          </p>

          {/* What's Next */}
          <div className="bg-gray-50 rounded-xl p-6 text-left mb-6">
            <h2 className="font-semibold text-[#006341] mb-4">What&apos;s Next?</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-[#006341] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  Check your email for a confirmation with all the details
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar size={20} className="text-[#006341] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  We&apos;ll arrive 1 hour early on your event day to set up
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-[#006341] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  Questions? Call us at {siteConfig.phones[0]}
                </span>
              </li>
            </ul>
          </div>

          {/* Balance Due Notice */}
          <div className="bg-[#006341]/10 rounded-xl p-4 mb-6">
            <p className="text-sm text-[#006341]">
              <strong>Remember:</strong> The remaining balance is due at the event.
              We accept cash, check, Zelle, CashApp, and Venmo.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full bg-[#006341] text-white py-3 rounded-lg font-medium hover:bg-[#004d31] transition-colors"
            >
              Return Home
            </Link>
            <Link
              href="/dashboard"
              className="block w-full border-2 border-[#006341] text-[#006341] py-3 rounded-lg font-medium hover:bg-[#006341]/10 transition-colors"
            >
              View My Bookings
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          {siteConfig.tagline}
        </p>
      </div>
    </div>
  );
}
