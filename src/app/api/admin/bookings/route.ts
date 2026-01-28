import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// Admin user IDs that can create manual bookings
const ADMIN_USER_IDS = process.env.ADMIN_USER_IDS?.split(",") || [];

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    // Check if user is admin (skip check if no admin IDs configured - for development)
    if (ADMIN_USER_IDS.length > 0 && (!userId || !ADMIN_USER_IDS.includes(userId))) {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    const body = await request.json();

    const {
      customerName,
      customerEmail,
      customerPhone,
      eventDate,
      eventTime,
      eventAddress,
      eventCity,
      eventZip,
      eventType,
      specialInstructions,
      packageId,
      guestCount,
      selectedMeats,
      selectedExtras,
      basePrice,
      extrasTotal,
      totalPrice,
      depositAmount,
      depositPaid,
      paymentNotes,
    } = body;

    // Validate required fields
    if (!customerName || !customerPhone || !eventDate || !eventTime || !eventAddress) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Combine payment notes with special instructions if provided
    const notes = [specialInstructions, paymentNotes].filter(Boolean).join("\n\n");

    // Create booking in database
    const { data: booking, error: bookingError } = await getSupabaseAdmin()
      .from("bookings")
      .insert({
        user_id: null, // Manual bookings don't have a user ID
        customer_name: customerName,
        customer_email: customerEmail || "",
        customer_phone: customerPhone,
        event_date: eventDate,
        event_time: eventTime,
        event_address: eventAddress,
        event_city: eventCity,
        event_zip: eventZip,
        event_type: eventType || null,
        special_instructions: notes || null,
        package_id: packageId,
        guest_count: guestCount,
        selected_meats: selectedMeats || [],
        selected_extras: selectedExtras || [],
        base_price: basePrice,
        extras_total: extrasTotal,
        total_price: totalPrice,
        deposit_amount: depositAmount,
        deposit_paid: depositPaid,
        payment_status: depositPaid ? "deposit_paid" : "pending",
        status: "confirmed", // Manual bookings are auto-confirmed
      })
      .select()
      .single();

    if (bookingError) {
      console.error("Error creating booking:", bookingError);
      return NextResponse.json(
        { error: "Failed to create booking" },
        { status: 500 }
      );
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Admin booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
