/**
 * Booking Configuration
 * Update this file to change booking rules and constraints
 */

export const bookingConfig = {
  // Capacity Limits
  maxEventsPerDay: 3,

  // Advance Booking Requirements
  minAdvanceBookingDays: 3,    // Minimum days in advance to book
  maxAdvanceBookingDays: 180,  // Maximum days in advance to book (6 months)

  // Operating Hours
  operatingHours: {
    start: 10,  // 10 AM
    end: 22,    // 10 PM
  },

  // Days of Operation (0 = Sunday, 6 = Saturday)
  operatingDays: [0, 1, 2, 3, 4, 5, 6], // All days

  // Blocked Dates (for holidays, etc.)
  blockedDates: [] as string[],
  // Example blocked dates:
  // blockedDates: ["2025-12-25", "2025-01-01"] as string[],

  // Deposit Settings
  deposit: {
    enabled: true,
    type: "percentage" as const,  // "percentage" or "fixed"
    amount: 25,                   // 25% deposit or fixed amount
    minAmount: 100,               // Minimum deposit amount
  },

  // Cancellation Policy
  cancellation: {
    fullRefundDays: 7,     // Full refund if cancelled 7+ days before
    partialRefundDays: 3,  // 50% refund if cancelled 3-6 days before
    partialRefundPercent: 50,
    // No refund if cancelled less than 3 days before
  },

  // Notification Settings
  notifications: {
    sendConfirmationEmail: true,
    sendReminderEmail: true,
    reminderDaysBefore: 2,
  },

  // Form Validation
  validation: {
    minGuests: 25,
    maxGuests: 500,
    requirePhone: true,
    requireAddress: true,
  },

  // Admin Notification Email (separate from business email)
  adminEmail: process.env.ADMIN_EMAIL || "",
};

export type BookingConfig = typeof bookingConfig;
