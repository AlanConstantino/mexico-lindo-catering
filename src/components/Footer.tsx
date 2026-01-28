import { Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#ce1126] text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-display mb-4">Questions? Call us.</h3>
            <div className="space-y-2">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-center gap-2 hover:text-[#a2fbcc] transition-colors"
                >
                  <Phone size={16} />
                  {phone}
                </a>
              ))}
              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-[#a2fbcc] transition-colors"
                >
                  <Mail size={16} />
                  {siteConfig.email}
                </a>
              )}
            </div>
          </div>

          {/* Business Info */}
          <div className="md:text-right">
            <h3 className="text-xl font-display mb-4">{siteConfig.name}</h3>
            <p className="opacity-80">
              Serving the {siteConfig.serviceArea} for more than{" "}
              {siteConfig.yearsInBusiness} years.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
