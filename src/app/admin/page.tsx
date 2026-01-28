import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  DollarSign,
  ArrowLeft,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
} from "lucide-react";
import { getSupabaseAdmin } from "@/lib/supabase";
import { siteConfig } from "@/config/site.config";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: `Admin Dashboard | ${siteConfig.name}`,
};

// Add admin user IDs here to protect the admin route
const ADMIN_USER_IDS = process.env.ADMIN_USER_IDS?.split(",") || [];

async function getAllBookings() {
  const { data, error } = await getSupabaseAdmin()
    .from("bookings")
    .select("*")
    .order("event_date", { ascending: true });

  if (error) {
    console.error("Error fetching bookings:", error);
    return [];
  }

  return data || [];
}

const getPackageName = (packageId: string) => {
  return menuConfig.packages.find((p) => p.id === packageId)?.name || packageId;
};

const getMeatNames = (meatIds: string[]) => {
  return meatIds
    .map((id) => menuConfig.meats.find((m) => m.id === id)?.name || id)
    .join(", ");
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "confirmed":
      return <CheckCircle size={20} className="text-green-600" />;
    case "pending":
      return <AlertCircle size={20} className="text-yellow-600" />;
    case "cancelled":
      return <XCircle size={20} className="text-red-600" />;
    default:
      return <AlertCircle size={20} className="text-gray-600" />;
  }
};

const getStatusBadge = (status: string) => {
  const colors: Record<string, string> = {
    confirmed: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    completed: "bg-blue-100 text-blue-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};

export default async function AdminPage() {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId) {
    redirect("/sign-in");
  }

  // Check if user is admin (you'll need to set ADMIN_USER_IDS in .env)
  // For initial setup, you can comment this out or add your Clerk user ID
  if (ADMIN_USER_IDS.length > 0 && !ADMIN_USER_IDS.includes(userId)) {
    redirect("/dashboard");
  }

  const bookings = await getAllBookings();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingBookings = bookings.filter(
    (b) => new Date(b.event_date) >= today && b.status !== "cancelled"
  );
  const todaysBookings = upcomingBookings.filter(
    (b) => new Date(b.event_date).toDateString() === today.toDateString()
  );
  const totalRevenue = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + Number(b.total_price), 0);
  const totalDeposits = bookings
    .filter((b) => b.deposit_paid)
    .reduce((sum, b) => sum + Number(b.deposit_amount), 0);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#006341] text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-[#a2fbcc] transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-display text-xl">{siteConfig.name}</span>
            </Link>
            <span className="text-sm">Admin: {user?.emailAddresses[0]?.emailAddress}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display text-[#006341]">
            Admin Dashboard
          </h1>
          <Link
            href="/admin/add-booking"
            className="flex items-center gap-2 bg-[#006341] text-white px-4 py-2 rounded-lg hover:bg-[#004d31] transition-colors"
          >
            <Plus size={20} />
            <span>Add Booking</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-[#006341]">
              {todaysBookings.length}
            </div>
            <div className="text-sm text-gray-500">Today&apos;s Events</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-[#006341]">
              {upcomingBookings.length}
            </div>
            <div className="text-sm text-gray-500">Upcoming Events</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-[#ce1126]">
              {formatCurrency(totalDeposits)}
            </div>
            <div className="text-sm text-gray-500">Deposits Collected</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-[#006341]">
              {formatCurrency(totalRevenue)}
            </div>
            <div className="text-sm text-gray-500">Total Revenue</div>
          </div>
        </div>

        {/* Today's Events */}
        {todaysBookings.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-[#ce1126] mb-4 flex items-center gap-2">
              <AlertCircle />
              Today&apos;s Events
            </h2>
            <div className="grid gap-4">
              {todaysBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#ce1126]"
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Customer Info */}
                    <div>
                      <h3 className="font-semibold text-lg text-[#006341] mb-2">
                        {booking.customer_name}
                      </h3>
                      <div className="space-y-1 text-sm">
                        <a
                          href={`tel:${booking.customer_phone}`}
                          className="flex items-center gap-2 text-gray-600 hover:text-[#006341]"
                        >
                          <Phone size={14} />
                          {booking.customer_phone}
                        </a>
                        <a
                          href={`mailto:${booking.customer_email}`}
                          className="flex items-center gap-2 text-gray-600 hover:text-[#006341]"
                        >
                          <Mail size={14} />
                          {booking.customer_email}
                        </a>
                      </div>
                    </div>

                    {/* Event Info */}
                    <div>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-[#006341]" />
                          <strong>{formatTime(booking.event_time)}</strong>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-[#006341]" />
                          {booking.event_address}, {booking.event_city}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={14} className="text-[#006341]" />
                          {booking.guest_count} guests - {getPackageName(booking.package_id)}
                        </div>
                      </div>
                      <div className="mt-2 text-sm">
                        <strong>Meats:</strong> {getMeatNames(booking.selected_meats)}
                      </div>
                    </div>

                    {/* Payment Info */}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#006341]">
                        {formatCurrency(booking.total_price)}
                      </div>
                      <div className="text-sm text-gray-500">
                        Deposit: {formatCurrency(booking.deposit_amount)}
                      </div>
                      <div className="text-sm font-semibold text-[#ce1126]">
                        Balance: {formatCurrency(booking.total_price - booking.deposit_amount)}
                      </div>
                    </div>
                  </div>
                  {booking.special_instructions && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg text-sm">
                      <strong>Notes:</strong> {booking.special_instructions}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* All Upcoming Bookings */}
        <section>
          <h2 className="text-xl font-semibold text-[#006341] mb-4">
            All Upcoming Bookings
          </h2>
          {upcomingBookings.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <Calendar size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No upcoming bookings</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">
                      Event
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">
                      Location
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                      Total
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {upcomingBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium">
                          {formatDate(booking.event_date)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {formatTime(booking.event_time)}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium">
                          {booking.customer_name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {booking.customer_phone}
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <div className="text-sm">
                          {getPackageName(booking.package_id)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {booking.guest_count} guests
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <div className="text-sm text-gray-600">
                          {booking.event_city}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="text-sm font-semibold">
                          {formatCurrency(booking.total_price)}
                        </div>
                        {booking.deposit_paid && (
                          <div className="text-xs text-green-600">
                            Deposit paid
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
