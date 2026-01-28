import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, MapPin, Users, CreditCard, ArrowLeft, Plus } from "lucide-react";
import { getSupabaseAdmin } from "@/lib/supabase";
import { siteConfig } from "@/config/site.config";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency, formatDate, formatTime } from "@/lib/utils";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: `My Bookings | ${siteConfig.name}`,
};

async function getBookings(userId: string) {
  const { data, error } = await getSupabaseAdmin()
    .from("bookings")
    .select("*")
    .eq("user_id", userId)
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

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "completed":
      return "bg-blue-100 text-blue-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default async function DashboardPage() {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId) {
    redirect("/sign-in");
  }

  const bookings = await getBookings(userId);

  const upcomingBookings = bookings.filter(
    (b) => new Date(b.event_date) >= new Date() && b.status !== "cancelled"
  );
  const pastBookings = bookings.filter(
    (b) => new Date(b.event_date) < new Date() || b.status === "cancelled"
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#006341] text-white py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-[#a2fbcc] transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-display text-xl">{siteConfig.name}</span>
            </Link>
            <span className="text-sm">Welcome, {user?.firstName || "Guest"}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display text-[#006341]">My Bookings</h1>
          <Link
            href="/booking"
            className="flex items-center gap-2 bg-[#ce1126] text-white px-4 py-2 rounded-lg hover:bg-[#a50e1f] transition-colors"
          >
            <Plus size={20} />
            New Booking
          </Link>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Calendar size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              No Bookings Yet
            </h2>
            <p className="text-gray-500 mb-6">
              You haven&apos;t made any bookings. Book your first taco catering event!
            </p>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#006341] text-white px-6 py-3 rounded-lg hover:bg-[#004d31] transition-colors"
            >
              <Plus size={20} />
              Book Now
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Upcoming Bookings */}
            {upcomingBookings.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-[#006341] mb-4">
                  Upcoming Events
                </h2>
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                booking.status
                              )}`}
                            >
                              {booking.status.charAt(0).toUpperCase() +
                                booking.status.slice(1)}
                            </span>
                            <span className="text-sm text-gray-500">
                              {getPackageName(booking.package_id)}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar size={16} className="text-[#006341]" />
                              {formatDate(booking.event_date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={16} className="text-[#006341]" />
                              {formatTime(booking.event_time)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={16} className="text-[#006341]" />
                              {booking.guest_count} guests
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin size={16} />
                            {booking.event_address}, {booking.event_city}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#006341]">
                            {formatCurrency(booking.total_price)}
                          </div>
                          {booking.deposit_paid && (
                            <div className="text-sm text-gray-500">
                              Balance due: {formatCurrency(booking.total_price - booking.deposit_amount)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Past Bookings */}
            {pastBookings.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-500 mb-4">
                  Past Events
                </h2>
                <div className="space-y-4 opacity-75">
                  {pastBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-xl shadow-md p-6"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                booking.status
                              )}`}
                            >
                              {booking.status.charAt(0).toUpperCase() +
                                booking.status.slice(1)}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar size={16} />
                              {formatDate(booking.event_date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users size={16} />
                              {booking.guest_count} guests
                            </span>
                          </div>
                        </div>

                        <div className="text-right text-gray-500">
                          {formatCurrency(booking.total_price)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
