import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getStripe } from "@/lib/stripe";
import { getSupabaseAdmin } from "@/lib/supabase";
import { siteConfig } from "@/config/site.config";
import { menuConfig } from "@/config/menu.config";
import { bookingConfig } from "@/config/booking.config";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    const body = await request.json();

    const {
      eventDate,
      eventTime,
      packageId,
      guestCount,
      selectedMeats,
      selectedExtras,
      customerName,
      customerEmail,
      customerPhone,
      eventAddress,
      eventCity,
      eventZip,
      eventType,
      specialInstructions,
      totalPrice,
      depositAmount,
    } = body;

    // Validate required fields
    if (!eventDate || !eventTime || !packageId || !guestCount || !customerEmail) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check date availability
    const { data: existingBookings, error: countError } = await getSupabaseAdmin()
      .from("bookings")
      .select("id")
      .eq("event_date", eventDate)
      .neq("status", "cancelled");

    if (countError) {
      console.error("Error checking availability:", countError);
      return NextResponse.json(
        { error: "Failed to check availability" },
        { status: 500 }
      );
    }

    if (existingBookings && existingBookings.length >= bookingConfig.maxEventsPerDay) {
      return NextResponse.json(
        { error: "This date is fully booked. Please choose another date." },
        { status: 400 }
      );
    }

    // Calculate pricing
    const pkg = menuConfig.packages.find((p) => p.id === packageId);
    const tier = pkg?.tiers.find((t) => t.guests === guestCount);
    const basePrice = tier?.price || 0;

    const extrasTotal = selectedExtras.reduce((total: number, selection: { id: string; quantity: number }) => {
      const extra = menuConfig.extras.find((e) => e.id === selection.id);
      return total + (extra ? extra.price * selection.quantity : 0);
    }, 0);

    const calculatedTotal = basePrice + extrasTotal;
    const calculatedDeposit = bookingConfig.deposit.enabled
      ? bookingConfig.deposit.type === "percentage"
        ? Math.max(
            (calculatedTotal * bookingConfig.deposit.amount) / 100,
            bookingConfig.deposit.minAmount
          )
        : bookingConfig.deposit.amount
      : calculatedTotal;

    // Create booking in database (pending status)
    const { data: booking, error: bookingError } = await getSupabaseAdmin()
      .from("bookings")
      .insert({
        user_id: userId || null,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        event_date: eventDate,
        event_time: eventTime,
        event_address: eventAddress,
        event_city: eventCity,
        event_zip: eventZip,
        event_type: eventType || null,
        special_instructions: specialInstructions || null,
        package_id: packageId,
        guest_count: guestCount,
        selected_meats: selectedMeats,
        selected_extras: selectedExtras,
        base_price: basePrice,
        extras_total: extrasTotal,
        total_price: calculatedTotal,
        deposit_amount: calculatedDeposit,
        deposit_paid: false,
        payment_status: "pending",
        status: "pending",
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

    // Create Stripe Checkout Session
    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${siteConfig.name} - Catering Deposit`,
              description: `${pkg?.name} for ${guestCount} guests on ${eventDate}`,
            },
            unit_amount: Math.round(calculatedDeposit * 100), // Stripe uses cents
          },
          quantity: 1,
        },
      ],
      metadata: {
        bookingId: booking.id,
        eventDate,
        guestCount: guestCount.toString(),
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking/cancel?booking_id=${booking.id}`,
    });

    // Update booking with Stripe session ID
    await getSupabaseAdmin()
      .from("bookings")
      .update({ stripe_session_id: session.id })
      .eq("id", booking.id);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
