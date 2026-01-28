"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, CreditCard, Loader2 } from "lucide-react";
import { format, addDays } from "date-fns";
import { DateTimePicker } from "./DateTimePicker";
import { PackageSelector } from "./PackageSelector";
import { MeatSelector } from "./MeatSelector";
import { ExtrasSelector } from "./ExtrasSelector";
import { CustomerInfo } from "./CustomerInfo";
import { OrderSummary } from "./OrderSummary";
import { menuConfig } from "@/config/menu.config";
import { bookingConfig } from "@/config/booking.config";

interface ExtraSelection {
  id: string;
  quantity: number;
}

interface CustomerInfoData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  eventAddress: string;
  eventCity: string;
  eventZip: string;
  eventType: string;
  specialInstructions: string;
}

const steps = [
  { id: 1, title: "Date & Time" },
  { id: 2, title: "Package" },
  { id: 3, title: "Menu" },
  { id: 4, title: "Extras" },
  { id: 5, title: "Details" },
];

export function BookingForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookedSlots, setBookedSlots] = useState<{ date: string; count: number }[]>([]);

  // Form State
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(menuConfig.packages[0].id);
  const [selectedTier, setSelectedTier] = useState(menuConfig.packages[0].tiers[0].guests);
  const [selectedMeats, setSelectedMeats] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraSelection[]>([]);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfoData>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    eventAddress: "",
    eventCity: "",
    eventZip: "",
    eventType: "",
    specialInstructions: "",
  });

  // Fetch availability data on mount
  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const startDate = format(addDays(new Date(), bookingConfig.minAdvanceBookingDays), "yyyy-MM-dd");
        const endDate = format(addDays(new Date(), bookingConfig.maxAdvanceBookingDays), "yyyy-MM-dd");

        const response = await fetch(`/api/availability?start=${startDate}&end=${endDate}`);
        if (response.ok) {
          const data = await response.json();
          if (data.availability) {
            setBookedSlots(data.availability);
          }
        }
      } catch (error) {
        console.error("Failed to fetch availability:", error);
      }
    };

    fetchAvailability();
  }, []);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!selectedDate) newErrors.date = "Please select a date";
        if (!selectedTime) newErrors.time = "Please select a time";
        break;
      case 2:
        if (!selectedPackage) newErrors.package = "Please select a package";
        if (!selectedTier) newErrors.tier = "Please select guest count";
        break;
      case 3:
        if (selectedMeats.length < menuConfig.meatsIncluded) {
          newErrors.meats = `Please select ${menuConfig.meatsIncluded} meats`;
        }
        break;
      case 5:
        if (!customerInfo.customerName.trim()) {
          newErrors.customerName = "Name is required";
        }
        if (!customerInfo.customerEmail.trim()) {
          newErrors.customerEmail = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.customerEmail)) {
          newErrors.customerEmail = "Please enter a valid email";
        }
        if (!customerInfo.customerPhone.trim()) {
          newErrors.customerPhone = "Phone number is required";
        }
        if (!customerInfo.eventAddress.trim()) {
          newErrors.eventAddress = "Address is required";
        }
        if (!customerInfo.eventCity.trim()) {
          newErrors.eventCity = "City is required";
        }
        if (!customerInfo.eventZip.trim()) {
          newErrors.eventZip = "ZIP code is required";
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const calculateTotal = () => {
    const pkg = menuConfig.packages.find((p) => p.id === selectedPackage);
    const tier = pkg?.tiers.find((t) => t.guests === selectedTier);
    const basePrice = tier?.price || 0;

    const extrasTotal = selectedExtras.reduce((total, selection) => {
      const extra = menuConfig.extras.find((e) => e.id === selection.id);
      return total + (extra ? extra.price * selection.quantity : 0);
    }, 0);

    return basePrice + extrasTotal;
  };

  const calculateDeposit = () => {
    const total = calculateTotal();
    if (!bookingConfig.deposit.enabled) return total;

    if (bookingConfig.deposit.type === "percentage") {
      return Math.max(
        (total * bookingConfig.deposit.amount) / 100,
        bookingConfig.deposit.minAmount
      );
    }
    return bookingConfig.deposit.amount;
  };

  const handleSubmit = async () => {
    if (!validateStep(5)) return;

    setIsSubmitting(true);

    try {
      // Create checkout session
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventDate: selectedDate,
          eventTime: selectedTime,
          packageId: selectedPackage,
          guestCount: selectedTier,
          selectedMeats,
          selectedExtras,
          ...customerInfo,
          totalPrice: calculateTotal(),
          depositAmount: calculateDeposit(),
        }),
      });

      const data = await response.json();

      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Failed to create checkout session");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      setErrors({ submit: "Failed to process booking. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <DateTimePicker
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onDateChange={setSelectedDate}
            onTimeChange={setSelectedTime}
            bookedSlots={bookedSlots}
          />
        );
      case 2:
        return (
          <PackageSelector
            selectedPackage={selectedPackage}
            selectedTier={selectedTier}
            onPackageChange={setSelectedPackage}
            onTierChange={setSelectedTier}
          />
        );
      case 3:
        return (
          <MeatSelector
            selectedMeats={selectedMeats}
            onMeatsChange={setSelectedMeats}
          />
        );
      case 4:
        return (
          <ExtrasSelector
            selectedExtras={selectedExtras}
            onExtrasChange={setSelectedExtras}
          />
        );
      case 5:
        return (
          <CustomerInfo
            data={customerInfo}
            onChange={setCustomerInfo}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Form */}
      <div className="lg:col-span-2">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                    ${currentStep >= step.id
                      ? "bg-[#006341] text-white"
                      : "bg-gray-200 text-gray-500"
                    }
                  `}
                >
                  {step.id}
                </div>
                <span
                  className={`ml-2 text-sm hidden sm:block ${
                    currentStep >= step.id ? "text-[#006341]" : "text-gray-400"
                  }`}
                >
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={`w-8 sm:w-16 h-0.5 mx-2 ${
                      currentStep > step.id ? "bg-[#006341]" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-display text-[#006341] mb-6">
            {steps[currentStep - 1].title}
          </h2>

          {renderStep()}

          {errors.submit && (
            <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg">
              {errors.submit}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors
                ${currentStep === 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-[#006341] hover:bg-[#006341]/10"
                }
              `}
            >
              <ChevronLeft size={20} />
              Back
            </button>

            {currentStep < steps.length ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-3 bg-[#006341] text-white rounded-lg font-medium hover:bg-[#004d31] transition-colors"
              >
                Continue
                <ChevronRight size={20} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-3 bg-[#ce1126] text-white rounded-lg font-medium hover:bg-[#a50e1f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard size={20} />
                    Pay Deposit
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:col-span-1">
        <OrderSummary
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedPackage={selectedPackage}
          selectedTier={selectedTier}
          selectedMeats={selectedMeats}
          selectedExtras={selectedExtras}
          customerName={customerInfo.customerName}
          eventAddress={customerInfo.eventAddress}
          eventCity={customerInfo.eventCity}
        />
      </div>
    </div>
  );
}
