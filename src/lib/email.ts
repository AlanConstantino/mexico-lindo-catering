import { Resend } from "resend";
import { siteConfig } from "@/config/site.config";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";

// Lazy initialization to avoid build-time errors
let resendInstance: Resend | null = null;

const getResend = () => {
  if (!resendInstance) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not set");
    }
    resendInstance = new Resend(process.env.RESEND_API_KEY);
  }
  return resendInstance;
};

interface Booking {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  event_date: string;
  event_time: string;
  event_address: string;
  event_city: string;
  event_zip: string;
  event_type: string | null;
  special_instructions: string | null;
  package_id: string;
  guest_count: number;
  selected_meats: string[];
  selected_extras: { id: string; quantity: number }[];
  base_price: number;
  extras_total: number;
  total_price: number;
  deposit_amount: number;
}

const getMeatName = (meatId: string) => {
  return menuConfig.meats.find((m) => m.id === meatId)?.name || meatId;
};

const getExtraName = (extraId: string) => {
  return menuConfig.extras.find((e) => e.id === extraId)?.name || extraId;
};

const getPackageName = (packageId: string) => {
  return menuConfig.packages.find((p) => p.id === packageId)?.name || packageId;
};

export async function sendBookingConfirmation(booking: Booking) {
  const meatsList = booking.selected_meats.map(getMeatName).join(", ");
  const extrasList = booking.selected_extras
    .map((e) => `${getExtraName(e.id)} x${e.quantity}`)
    .join(", ");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #006341; color: white; padding: 20px; text-align: center; }
        .header h1 { margin: 0; }
        .content { padding: 20px; background: #f9f9f9; }
        .section { margin-bottom: 20px; }
        .section h2 { color: #006341; border-bottom: 2px solid #006341; padding-bottom: 5px; }
        .detail { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
        .total { background: #006341; color: white; padding: 15px; text-align: center; font-size: 18px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${siteConfig.name}</h1>
          <p>Booking Confirmation</p>
        </div>

        <div class="content">
          <p>Dear ${booking.customer_name},</p>
          <p>Thank you for booking with us! Your catering event has been confirmed.</p>

          <div class="section">
            <h2>Event Details</h2>
            <div class="detail"><span>Date:</span><span>${formatDate(booking.event_date)}</span></div>
            <div class="detail"><span>Time:</span><span>${formatTime(booking.event_time)}</span></div>
            <div class="detail"><span>Location:</span><span>${booking.event_address}, ${booking.event_city} ${booking.event_zip}</span></div>
            ${booking.event_type ? `<div class="detail"><span>Event Type:</span><span>${booking.event_type}</span></div>` : ""}
          </div>

          <div class="section">
            <h2>Package Details</h2>
            <div class="detail"><span>Package:</span><span>${getPackageName(booking.package_id)}</span></div>
            <div class="detail"><span>Guests:</span><span>${booking.guest_count}</span></div>
            <div class="detail"><span>Meats:</span><span>${meatsList}</span></div>
            ${extrasList ? `<div class="detail"><span>Extras:</span><span>${extrasList}</span></div>` : ""}
          </div>

          <div class="section">
            <h2>Payment Summary</h2>
            <div class="detail"><span>Package Price:</span><span>${formatCurrency(booking.base_price)}</span></div>
            ${booking.extras_total > 0 ? `<div class="detail"><span>Extras:</span><span>${formatCurrency(booking.extras_total)}</span></div>` : ""}
            <div class="detail"><strong>Total:</strong><strong>${formatCurrency(booking.total_price)}</strong></div>
            <div class="detail" style="color: #006341;"><span>Deposit Paid:</span><span>${formatCurrency(booking.deposit_amount)}</span></div>
            <div class="detail"><span>Balance Due:</span><span>${formatCurrency(booking.total_price - booking.deposit_amount)}</span></div>
          </div>

          ${booking.special_instructions ? `
          <div class="section">
            <h2>Special Instructions</h2>
            <p>${booking.special_instructions}</p>
          </div>
          ` : ""}
        </div>

        <div class="total">
          Balance Due at Event: ${formatCurrency(booking.total_price - booking.deposit_amount)}
        </div>

        <div class="footer">
          <p>Questions? Contact us at ${siteConfig.phones.join(" or ")}</p>
          <p>&copy; ${new Date().getFullYear()} ${siteConfig.name}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await getResend().emails.send({
      from: `${siteConfig.name} <bookings@${process.env.RESEND_DOMAIN || "resend.dev"}>`,
      to: booking.customer_email,
      subject: `Booking Confirmed - ${formatDate(booking.event_date)}`,
      html,
    });
    console.log("Confirmation email sent to:", booking.customer_email);
  } catch (error) {
    console.error("Error sending confirmation email:", error);
  }
}

export async function sendOwnerNotification(booking: Booking) {
  const meatsList = booking.selected_meats.map(getMeatName).join(", ");
  const extrasList = booking.selected_extras
    .map((e) => `${getExtraName(e.id)} x${e.quantity}`)
    .join(", ");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #ce1126; color: white; padding: 20px; text-align: center; }
        .header h1 { margin: 0; }
        .content { padding: 20px; background: #f9f9f9; }
        .section { margin-bottom: 20px; }
        .section h2 { color: #006341; border-bottom: 2px solid #006341; padding-bottom: 5px; }
        .detail { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
        .alert { background: #006341; color: white; padding: 15px; text-align: center; font-size: 18px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>NEW BOOKING!</h1>
          <p>${formatDate(booking.event_date)} at ${formatTime(booking.event_time)}</p>
        </div>

        <div class="alert">
          Deposit Received: ${formatCurrency(booking.deposit_amount)}
        </div>

        <div class="content">
          <div class="section">
            <h2>Customer Information</h2>
            <div class="detail"><span>Name:</span><span>${booking.customer_name}</span></div>
            <div class="detail"><span>Email:</span><span>${booking.customer_email}</span></div>
            <div class="detail"><span>Phone:</span><span>${booking.customer_phone}</span></div>
          </div>

          <div class="section">
            <h2>Event Details</h2>
            <div class="detail"><span>Date:</span><span>${formatDate(booking.event_date)}</span></div>
            <div class="detail"><span>Time:</span><span>${formatTime(booking.event_time)}</span></div>
            <div class="detail"><span>Location:</span><span>${booking.event_address}, ${booking.event_city} ${booking.event_zip}</span></div>
            ${booking.event_type ? `<div class="detail"><span>Event Type:</span><span>${booking.event_type}</span></div>` : ""}
          </div>

          <div class="section">
            <h2>Order Details</h2>
            <div class="detail"><span>Package:</span><span>${getPackageName(booking.package_id)}</span></div>
            <div class="detail"><span>Guests:</span><span>${booking.guest_count}</span></div>
            <div class="detail"><span>Meats:</span><span>${meatsList}</span></div>
            ${extrasList ? `<div class="detail"><span>Extras:</span><span>${extrasList}</span></div>` : ""}
          </div>

          <div class="section">
            <h2>Payment</h2>
            <div class="detail"><span>Total:</span><span>${formatCurrency(booking.total_price)}</span></div>
            <div class="detail"><span>Deposit Paid:</span><span>${formatCurrency(booking.deposit_amount)}</span></div>
            <div class="detail"><strong>Balance Due:</strong><strong>${formatCurrency(booking.total_price - booking.deposit_amount)}</strong></div>
          </div>

          ${booking.special_instructions ? `
          <div class="section">
            <h2>Special Instructions</h2>
            <p style="background: #fff3cd; padding: 10px; border-radius: 5px;">${booking.special_instructions}</p>
          </div>
          ` : ""}
        </div>
      </div>
    </body>
    </html>
  `;

  const adminEmail = process.env.ADMIN_EMAIL || siteConfig.email;

  try {
    await getResend().emails.send({
      from: `${siteConfig.name} Bookings <bookings@${process.env.RESEND_DOMAIN || "resend.dev"}>`,
      to: adminEmail,
      subject: `NEW BOOKING: ${booking.customer_name} - ${formatDate(booking.event_date)}`,
      html,
    });
    console.log("Owner notification sent to:", adminEmail);
  } catch (error) {
    console.error("Error sending owner notification:", error);
  }
}
