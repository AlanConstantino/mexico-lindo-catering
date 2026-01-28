"use client";

import { Calendar, Clock, Users, MapPin } from "lucide-react";
import { menuConfig } from "@/config/menu.config";
import { bookingConfig } from "@/config/booking.config";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";

interface ExtraSelection {
  id: string;
  quantity: number;
}

interface OrderSummaryProps {
  selectedDate: string;
  selectedTime: string;
  selectedPackage: string;
  selectedTier: number;
  selectedMeats: string[];
  selectedExtras: ExtraSelection[];
  customerName: string;
  eventAddress: string;
  eventCity: string;
}

export function OrderSummary({
  selectedDate,
  selectedTime,
  selectedPackage,
  selectedTier,
  selectedMeats,
  selectedExtras,
  customerName,
  eventAddress,
  eventCity,
}: OrderSummaryProps) {
  const pkg = menuConfig.packages.find((p) => p.id === selectedPackage);
  const tier = pkg?.tiers.find((t) => t.guests === selectedTier);
  const basePrice = tier?.price || 0;

  const extrasTotal = selectedExtras.reduce((total, selection) => {
    const extra = menuConfig.extras.find((e) => e.id === selection.id);
    return total + (extra ? extra.price * selection.quantity : 0);
  }, 0);

  const totalPrice = basePrice + extrasTotal;

  const depositAmount = bookingConfig.deposit.enabled
    ? bookingConfig.deposit.type === "percentage"
      ? Math.max(
          (totalPrice * bookingConfig.deposit.amount) / 100,
          bookingConfig.deposit.minAmount
        )
      : bookingConfig.deposit.amount
    : totalPrice;

  const getMeatName = (meatId: string) => {
    return menuConfig.meats.find((m) => m.id === meatId)?.name || meatId;
  };

  const getExtraName = (extraId: string) => {
    return menuConfig.extras.find((e) => e.id === extraId)?.name || extraId;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
      <h3 className="text-xl font-display text-[#006341] mb-6">Order Summary</h3>

      {/* Event Details */}
      <div className="space-y-3 mb-6 pb-6 border-b">
        {selectedDate && (
          <div className="flex items-center gap-3 text-sm">
            <Calendar size={16} className="text-[#006341]" />
            <span>{formatDate(selectedDate)}</span>
          </div>
        )}
        {selectedTime && (
          <div className="flex items-center gap-3 text-sm">
            <Clock size={16} className="text-[#006341]" />
            <span>{formatTime(selectedTime)}</span>
          </div>
        )}
        {selectedTier > 0 && (
          <div className="flex items-center gap-3 text-sm">
            <Users size={16} className="text-[#006341]" />
            <span>{selectedTier} guests</span>
          </div>
        )}
        {eventAddress && (
          <div className="flex items-start gap-3 text-sm">
            <MapPin size={16} className="text-[#006341] mt-0.5" />
            <span>
              {eventAddress}
              {eventCity && `, ${eventCity}`}
            </span>
          </div>
        )}
      </div>

      {/* Package */}
      {pkg && (
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <span className="font-medium">{pkg.name}</span>
            <span className="font-semibold">{formatCurrency(basePrice)}</span>
          </div>
          <span className="text-sm text-gray-500">Up to {selectedTier} guests</span>
        </div>
      )}

      {/* Meats */}
      {selectedMeats.length > 0 && (
        <div className="mb-4">
          <span className="text-sm text-gray-500">Selected meats:</span>
          <div className="flex flex-wrap gap-2 mt-1">
            {selectedMeats.map((meatId) => (
              <span
                key={meatId}
                className="bg-[#a2fbcc] text-[#006341] text-xs px-2 py-1 rounded-full"
              >
                {getMeatName(meatId)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Extras */}
      {selectedExtras.length > 0 && (
        <div className="mb-4 pt-4 border-t">
          <span className="text-sm text-gray-500 mb-2 block">Extras:</span>
          {selectedExtras.map((selection) => {
            const extra = menuConfig.extras.find((e) => e.id === selection.id);
            if (!extra) return null;

            return (
              <div key={selection.id} className="flex justify-between text-sm py-1">
                <span>
                  {getExtraName(selection.id)} x{selection.quantity}
                </span>
                <span>{formatCurrency(extra.price * selection.quantity)}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Totals */}
      <div className="pt-4 border-t space-y-2">
        {extrasTotal > 0 && (
          <>
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(basePrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Extras</span>
              <span>{formatCurrency(extrasTotal)}</span>
            </div>
          </>
        )}
        <div className="flex justify-between text-lg font-bold pt-2">
          <span>Total</span>
          <span className="text-[#006341]">{formatCurrency(totalPrice)}</span>
        </div>

        {bookingConfig.deposit.enabled && (
          <div className="bg-[#ce1126]/10 rounded-lg p-3 mt-4">
            <div className="flex justify-between font-semibold text-[#ce1126]">
              <span>Deposit Due Today</span>
              <span>{formatCurrency(depositAmount)}</span>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              {bookingConfig.deposit.amount}% deposit required to confirm booking.
              Remaining balance due at event.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
