"use client";

import { User, Mail, Phone, MapPin, MessageSquare } from "lucide-react";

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

interface CustomerInfoProps {
  data: CustomerInfoData;
  onChange: (data: CustomerInfoData) => void;
  errors?: Partial<Record<keyof CustomerInfoData, string>>;
}

const eventTypes = [
  "Birthday Party",
  "Wedding",
  "Corporate Event",
  "Graduation",
  "Holiday Party",
  "Baby Shower",
  "Family Reunion",
  "Other",
];

export function CustomerInfo({ data, onChange, errors }: CustomerInfoProps) {
  const handleChange = (field: keyof CustomerInfoData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-[#006341]">
        Contact Information
      </h3>

      {/* Personal Info */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <User size={16} />
            Full Name *
          </label>
          <input
            type="text"
            value={data.customerName}
            onChange={(e) => handleChange("customerName", e.target.value)}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:border-[#006341]
              ${errors?.customerName ? "border-red-500" : "border-gray-200"}
            `}
            placeholder="John Doe"
          />
          {errors?.customerName && (
            <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Mail size={16} />
            Email Address *
          </label>
          <input
            type="email"
            value={data.customerEmail}
            onChange={(e) => handleChange("customerEmail", e.target.value)}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:border-[#006341]
              ${errors?.customerEmail ? "border-red-500" : "border-gray-200"}
            `}
            placeholder="john@example.com"
          />
          {errors?.customerEmail && (
            <p className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Phone size={16} />
            Phone Number *
          </label>
          <input
            type="tel"
            value={data.customerPhone}
            onChange={(e) => handleChange("customerPhone", e.target.value)}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:border-[#006341]
              ${errors?.customerPhone ? "border-red-500" : "border-gray-200"}
            `}
            placeholder="(555) 123-4567"
          />
          {errors?.customerPhone && (
            <p className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>
          )}
        </div>

        {/* Event Type */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            Event Type
          </label>
          <select
            value={data.eventType}
            onChange={(e) => handleChange("eventType", e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 transition-colors focus:outline-none focus:border-[#006341]"
          >
            <option value="">Select event type...</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Event Location */}
      <h3 className="text-lg font-semibold text-[#006341] pt-4">
        Event Location
      </h3>

      <div className="space-y-4">
        {/* Address */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <MapPin size={16} />
            Street Address *
          </label>
          <input
            type="text"
            value={data.eventAddress}
            onChange={(e) => handleChange("eventAddress", e.target.value)}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:border-[#006341]
              ${errors?.eventAddress ? "border-red-500" : "border-gray-200"}
            `}
            placeholder="123 Main Street"
          />
          {errors?.eventAddress && (
            <p className="text-red-500 text-sm mt-1">{errors.eventAddress}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* City */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              City *
            </label>
            <input
              type="text"
              value={data.eventCity}
              onChange={(e) => handleChange("eventCity", e.target.value)}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-colors
                focus:outline-none focus:border-[#006341]
                ${errors?.eventCity ? "border-red-500" : "border-gray-200"}
              `}
              placeholder="Los Angeles"
            />
            {errors?.eventCity && (
              <p className="text-red-500 text-sm mt-1">{errors.eventCity}</p>
            )}
          </div>

          {/* ZIP */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              ZIP Code *
            </label>
            <input
              type="text"
              value={data.eventZip}
              onChange={(e) => handleChange("eventZip", e.target.value)}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-colors
                focus:outline-none focus:border-[#006341]
                ${errors?.eventZip ? "border-red-500" : "border-gray-200"}
              `}
              placeholder="90001"
            />
            {errors?.eventZip && (
              <p className="text-red-500 text-sm mt-1">{errors.eventZip}</p>
            )}
          </div>
        </div>
      </div>

      {/* Special Instructions */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
          <MessageSquare size={16} />
          Special Instructions (Optional)
        </label>
        <textarea
          value={data.specialInstructions}
          onChange={(e) => handleChange("specialInstructions", e.target.value)}
          rows={4}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 transition-colors focus:outline-none focus:border-[#006341] resize-none"
          placeholder="Any dietary restrictions, parking instructions, or other notes..."
        />
      </div>
    </div>
  );
}
