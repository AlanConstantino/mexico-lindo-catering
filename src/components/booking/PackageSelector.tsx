"use client";

import { Users, Clock } from "lucide-react";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency } from "@/lib/utils";

interface PackageSelectorProps {
  selectedPackage: string;
  selectedTier: number;
  onPackageChange: (packageId: string) => void;
  onTierChange: (guests: number) => void;
}

export function PackageSelector({
  selectedPackage,
  selectedTier,
  onPackageChange,
  onTierChange,
}: PackageSelectorProps) {
  const currentPackage = menuConfig.packages.find((p) => p.id === selectedPackage);

  return (
    <div className="space-y-6">
      {/* Package Selection */}
      <div>
        <label className="flex items-center gap-2 text-lg font-semibold text-[#006341] mb-4">
          <Clock size={20} />
          Select Service Duration
        </label>

        <div className="grid md:grid-cols-2 gap-4">
          {menuConfig.packages.map((pkg) => (
            <button
              key={pkg.id}
              type="button"
              onClick={() => {
                onPackageChange(pkg.id);
                // Reset tier when package changes
                onTierChange(pkg.tiers[0].guests);
              }}
              className={`
                p-6 rounded-xl border-2 text-left transition-all
                ${selectedPackage === pkg.id
                  ? "border-[#006341] bg-[#006341]/5 shadow-lg"
                  : "border-gray-200 hover:border-[#006341]/50"
                }
              `}
            >
              <h3 className="text-xl font-display text-[#006341]">{pkg.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{pkg.description}</p>
              <p className="text-lg font-semibold mt-2">
                Starting at {formatCurrency(pkg.tiers[0].price)}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Guest Count Selection */}
      {currentPackage && (
        <div>
          <label className="flex items-center gap-2 text-lg font-semibold text-[#006341] mb-4">
            <Users size={20} />
            Select Guest Count
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {currentPackage.tiers.map((tier) => (
              <button
                key={tier.guests}
                type="button"
                onClick={() => onTierChange(tier.guests)}
                className={`
                  p-4 rounded-xl border-2 transition-all
                  ${selectedTier === tier.guests
                    ? "border-[#006341] bg-[#006341] text-white"
                    : "border-gray-200 hover:border-[#006341]/50"
                  }
                `}
              >
                <div className="text-lg font-semibold">{tier.guests}</div>
                <div className="text-sm opacity-80">guests</div>
                <div className={`text-lg font-bold mt-2 ${selectedTier === tier.guests ? "text-white" : "text-[#ce1126]"}`}>
                  {formatCurrency(tier.price)}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Extra Hour Info */}
      <div className="bg-[#a2fbcc]/30 rounded-xl p-4 text-sm">
        <p className="text-[#006341]">
          <strong>Note:</strong> {menuConfig.setupInfo}
        </p>
        <p className="text-[#006341] mt-2">
          Additional hours available at {formatCurrency(menuConfig.extraHourRate)}/hour
        </p>
      </div>
    </div>
  );
}
