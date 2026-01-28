/**
 * Booking Types
 */

export interface Booking {
  id: string;
  userId?: string;

  // Customer Info
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  // Event Details
  eventDate: string;  // ISO date string
  eventTime: string;  // HH:MM format
  eventAddress: string;
  eventCity: string;
  eventZip: string;
  eventType?: string; // Birthday, Wedding, Corporate, etc.
  specialInstructions?: string;

  // Package Details
  packageId: string;
  guestCount: number;
  selectedMeats: string[];  // Array of meat IDs
  selectedExtras: { id: string; quantity: number }[];

  // Pricing
  basePrice: number;
  extrasTotal: number;
  totalPrice: number;
  depositAmount: number;
  depositPaid: boolean;

  // Payment
  stripePaymentIntentId?: string;
  stripeSessionId?: string;
  paymentStatus: "pending" | "deposit_paid" | "paid" | "refunded" | "failed";

  // Booking Status
  status: "pending" | "confirmed" | "cancelled" | "completed";

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

export interface BookingFormData {
  // Customer Info
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  // Event Details
  eventDate: string;
  eventTime: string;
  eventAddress: string;
  eventCity: string;
  eventZip: string;
  eventType: string;
  specialInstructions: string;

  // Package Selection
  packageId: string;
  guestCount: number;
  selectedMeats: string[];
  selectedExtras: { id: string; quantity: number }[];
}

export interface DateAvailability {
  date: string;
  availableSlots: number;
  isAvailable: boolean;
}

export interface TimeSlot {
  time: string;
  label: string;
  available: boolean;
}
