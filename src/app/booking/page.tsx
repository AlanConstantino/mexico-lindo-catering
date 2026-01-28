import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookingForm } from "@/components/booking";
import { siteConfig } from "@/config/site.config";

export const metadata = {
  title: `Book Your Event | ${siteConfig.name}`,
  description: "Book taco catering for your next event",
};

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#006341] text-white py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-[#a2fbcc] transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-display text-xl">{siteConfig.name}</span>
            </Link>
            <span className="text-sm">
              Questions? Call{" "}
              <a href={`tel:${siteConfig.phones[0].replace(/[^0-9]/g, "")}`} className="underline">
                {siteConfig.phones[0]}
              </a>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display text-[#006341] mb-2">
            Book Your Event
          </h1>
          <p className="text-gray-600">
            Complete the form below to reserve your catering date
          </p>
        </div>

        <BookingForm />
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-600">
          <p>
            Need help? Call us at{" "}
            {siteConfig.phones.map((phone, i) => (
              <span key={phone}>
                <a
                  href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                  className="text-[#006341] hover:underline"
                >
                  {phone}
                </a>
                {i < siteConfig.phones.length - 1 && " or "}
              </span>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
