import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { bookingConfig } from "@/config/booking.config";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get("start");
    const endDate = searchParams.get("end");

    if (!startDate || !endDate) {
      return NextResponse.json(
        { error: "Start and end dates are required" },
        { status: 400 }
      );
    }

    // Get booking counts for the date range
    const { data: bookings, error } = await getSupabaseAdmin()
      .from("bookings")
      .select("event_date")
      .gte("event_date", startDate)
      .lte("event_date", endDate)
      .neq("status", "cancelled");

    if (error) {
      console.error("Error fetching availability:", error);
      return NextResponse.json(
        { error: "Failed to fetch availability" },
        { status: 500 }
      );
    }

    // Count bookings per date
    const dateCounts: Record<string, number> = {};
    bookings?.forEach((booking) => {
      const date = booking.event_date;
      dateCounts[date] = (dateCounts[date] || 0) + 1;
    });

    // Convert to array with availability info
    const availability = Object.entries(dateCounts).map(([date, count]) => ({
      date,
      count,
      availableSlots: Math.max(0, bookingConfig.maxEventsPerDay - count),
      isAvailable: count < bookingConfig.maxEventsPerDay,
    }));

    return NextResponse.json({ availability, maxEventsPerDay: bookingConfig.maxEventsPerDay });
  } catch (error) {
    console.error("Availability error:", error);
    return NextResponse.json(
      { error: "Failed to check availability" },
      { status: 500 }
    );
  }
}
