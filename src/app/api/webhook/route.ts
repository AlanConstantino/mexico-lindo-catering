import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendBookingConfirmation, sendOwnerNotification } from "@/lib/email";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const bookingId = session.metadata?.bookingId;

        if (!bookingId) {
          console.error("No booking ID in session metadata");
          break;
        }

        // Update booking status
        const { data: booking, error: updateError } = await getSupabaseAdmin()
          .from("bookings")
          .update({
            deposit_paid: true,
            payment_status: "deposit_paid",
            status: "confirmed",
            stripe_payment_intent_id: session.payment_intent as string,
          })
          .eq("id", bookingId)
          .select()
          .single();

        if (updateError) {
          console.error("Error updating booking:", updateError);
          break;
        }

        // Send confirmation emails
        if (booking) {
          await Promise.all([
            sendBookingConfirmation(booking),
            sendOwnerNotification(booking),
          ]);
        }

        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        const bookingId = session.metadata?.bookingId;

        if (bookingId) {
          // Mark booking as failed if payment session expired
          await getSupabaseAdmin()
            .from("bookings")
            .update({
              payment_status: "failed",
              status: "cancelled",
            })
            .eq("id", bookingId);
        }
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        // Find booking by payment intent
        const { data: booking } = await getSupabaseAdmin()
          .from("bookings")
          .select()
          .eq("stripe_payment_intent_id", paymentIntent.id)
          .single();

        if (booking) {
          await getSupabaseAdmin()
            .from("bookings")
            .update({ payment_status: "failed" })
            .eq("id", booking.id);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
