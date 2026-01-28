import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Lazy initialization to avoid build-time errors
let supabaseInstance: SupabaseClient | null = null;
let supabaseAdminInstance: SupabaseClient | null = null;

// Client for browser usage (uses anon key with RLS)
export const getSupabase = () => {
  if (!supabaseInstance) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error("Supabase URL or anon key is not set");
    }
    supabaseInstance = createClient(url, key);
  }
  return supabaseInstance;
};

// Admin client for server-side operations (bypasses RLS)
export const getSupabaseAdmin = () => {
  if (!supabaseAdminInstance) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new Error("Supabase URL or service role key is not set");
    }
    supabaseAdminInstance = createClient(url, key);
  }
  return supabaseAdminInstance;
};

// Aliases for easier access (getter-based to avoid early initialization)
export const supabase = {
  get from() {
    return getSupabase().from.bind(getSupabase());
  },
};

export const supabaseAdmin = {
  get from() {
    return getSupabaseAdmin().from.bind(getSupabaseAdmin());
  },
};

// Type definitions for our database
export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string;
          user_id: string | null;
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
          deposit_paid: boolean;
          stripe_payment_intent_id: string | null;
          stripe_session_id: string | null;
          payment_status: "pending" | "deposit_paid" | "paid" | "refunded" | "failed";
          status: "pending" | "confirmed" | "cancelled" | "completed";
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["bookings"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
      };
    };
  };
}
