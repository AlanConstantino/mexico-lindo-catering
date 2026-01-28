"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency } from "@/lib/utils";

export default function AddBookingPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    eventDate: "",
    eventTime: "12:00",
    eventAddress: "",
    eventCity: "",
    eventZip: "",
    eventType: "",
    specialInstructions: "",
    packageId: menuConfig.packages[0].id,
    guestCount: menuConfig.packages[0].tiers[0].guests,
    selectedMeats: [] as string[],
    selectedExtras: [] as { id: string; quantity: number }[],
    depositPaid: true, // Phone bookings typically have deposit handled separately
    paymentNotes: "",
  });

  const currentPackage = menuConfig.packages.find((p) => p.id === formData.packageId);
  const currentTier = currentPackage?.tiers.find((t) => t.guests === formData.guestCount);
  const basePrice = currentTier?.price || 0;

  const extrasTotal = formData.selectedExtras.reduce((total, selection) => {
    const extra = menuConfig.extras.find((e) => e.id === selection.id);
    return total + (extra ? extra.price * selection.quantity : 0);
  }, 0);

  const totalPrice = basePrice + extrasTotal;

  const handleMeatToggle = (meatId: string) => {
    const current = formData.selectedMeats;
    if (current.includes(meatId)) {
      setFormData({ ...formData, selectedMeats: current.filter((id) => id !== meatId) });
    } else if (current.length < menuConfig.meatsIncluded) {
      setFormData({ ...formData, selectedMeats: [...current, meatId] });
    }
  };

  const handleExtraChange = (extraId: string, quantity: number) => {
    const current = formData.selectedExtras.filter((e) => e.id !== extraId);
    if (quantity > 0) {
      current.push({ id: extraId, quantity });
    }
    setFormData({ ...formData, selectedExtras: current });
  };

  const getExtraQuantity = (extraId: string) => {
    return formData.selectedExtras.find((e) => e.id === extraId)?.quantity || 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/admin/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          basePrice,
          extrasTotal,
          totalPrice,
          depositAmount: formData.depositPaid ? totalPrice * 0.25 : 0,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create booking");
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/admin");
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Save size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-display text-[#006341] mb-2">Booking Created!</h2>
          <p className="text-gray-600">Redirecting to admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#006341] text-white py-4">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            href="/admin"
            className="flex items-center gap-2 hover:text-[#a2fbcc] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Admin</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-display text-[#006341] mb-8">
          Add Manual Booking
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Customer Info */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#006341] mb-4">Customer Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                  placeholder="Optional for phone bookings"
                />
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#006341] mb-4">Event Details</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  required
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                <input
                  type="time"
                  required
                  value={formData.eventTime}
                  onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <input
                  type="text"
                  required
                  value={formData.eventAddress}
                  onChange={(e) => setFormData({ ...formData, eventAddress: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={formData.eventCity}
                  onChange={(e) => setFormData({ ...formData, eventCity: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ZIP *</label>
                <input
                  type="text"
                  required
                  value={formData.eventZip}
                  onChange={(e) => setFormData({ ...formData, eventZip: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                >
                  <option value="">Select type...</option>
                  <option value="Birthday Party">Birthday Party</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Corporate Event">Corporate Event</option>
                  <option value="Graduation">Graduation</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Package Selection */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#006341] mb-4">Package</h2>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Package *</label>
                <select
                  value={formData.packageId}
                  onChange={(e) => {
                    const pkg = menuConfig.packages.find((p) => p.id === e.target.value);
                    setFormData({
                      ...formData,
                      packageId: e.target.value,
                      guestCount: pkg?.tiers[0].guests || 25,
                    });
                  }}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                >
                  {menuConfig.packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Guest Count *</label>
                <select
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                >
                  {currentPackage?.tiers.map((tier) => (
                    <option key={tier.guests} value={tier.guests}>
                      {tier.guests} guests - {formatCurrency(tier.price)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Meat Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Meats ({formData.selectedMeats.length}/{menuConfig.meatsIncluded})
              </label>
              <div className="flex flex-wrap gap-2">
                {menuConfig.meats.map((meat) => (
                  <button
                    key={meat.id}
                    type="button"
                    onClick={() => handleMeatToggle(meat.id)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      formData.selectedMeats.includes(meat.id)
                        ? "bg-[#006341] text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {meat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Extras</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {menuConfig.extras.map((extra) => (
                  <div key={extra.id} className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      value={getExtraQuantity(extra.id)}
                      onChange={(e) => handleExtraChange(extra.id, Number(e.target.value))}
                      className="w-16 px-2 py-1 border rounded text-center"
                    />
                    <span className="text-sm">
                      {extra.name} ({formatCurrency(extra.price)})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment & Notes */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#006341] mb-4">Payment & Notes</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="depositPaid"
                  checked={formData.depositPaid}
                  onChange={(e) => setFormData({ ...formData, depositPaid: e.target.checked })}
                  className="w-4 h-4 text-[#006341] rounded focus:ring-[#006341]"
                />
                <label htmlFor="depositPaid" className="text-sm font-medium text-gray-700">
                  Deposit received
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Notes (e.g., "Paid $200 cash deposit")
                </label>
                <input
                  type="text"
                  value={formData.paymentNotes}
                  onChange={(e) => setFormData({ ...formData, paymentNotes: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
                <textarea
                  value={formData.specialInstructions}
                  onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006341] focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Summary & Submit */}
          <div className="bg-[#006341] text-white rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl">Total:</span>
              <span className="text-3xl font-bold">{formatCurrency(totalPrice)}</span>
            </div>
            {error && (
              <div className="bg-red-500 text-white p-3 rounded-lg mb-4">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={isSubmitting || formData.selectedMeats.length < menuConfig.meatsIncluded}
              className="w-full bg-white text-[#006341] py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Creating Booking...
                </>
              ) : (
                <>
                  <Save size={20} />
                  Create Booking
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
