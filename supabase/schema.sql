-- Catering Booking Schema
-- Run this in your Supabase SQL editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id TEXT, -- Clerk user ID (nullable for guest bookings)

  -- Customer Information
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,

  -- Event Details
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  event_address TEXT NOT NULL,
  event_city TEXT NOT NULL,
  event_zip TEXT NOT NULL,
  event_type TEXT,
  special_instructions TEXT,

  -- Package Details
  package_id TEXT NOT NULL,
  guest_count INTEGER NOT NULL,
  selected_meats TEXT[] NOT NULL DEFAULT '{}',
  selected_extras JSONB NOT NULL DEFAULT '[]',

  -- Pricing
  base_price DECIMAL(10,2) NOT NULL,
  extras_total DECIMAL(10,2) NOT NULL DEFAULT 0,
  total_price DECIMAL(10,2) NOT NULL,
  deposit_amount DECIMAL(10,2) NOT NULL,
  deposit_paid BOOLEAN NOT NULL DEFAULT FALSE,

  -- Payment Information
  stripe_payment_intent_id TEXT,
  stripe_session_id TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'deposit_paid', 'paid', 'refunded', 'failed')),

  -- Booking Status
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for efficient date queries (capacity checking)
CREATE INDEX IF NOT EXISTS idx_bookings_event_date ON bookings(event_date);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_bookings_updated_at ON bookings;
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own bookings
CREATE POLICY "Users can view own bookings" ON bookings
  FOR SELECT
  USING (user_id = current_setting('request.jwt.claims', true)::json->>'sub');

-- Policy: Users can create bookings
CREATE POLICY "Anyone can create bookings" ON bookings
  FOR INSERT
  WITH CHECK (true);

-- Policy: Service role can do anything (for admin operations)
CREATE POLICY "Service role has full access" ON bookings
  USING (current_setting('request.jwt.claims', true)::json->>'role' = 'service_role');

-- View for daily booking counts (for capacity checking)
CREATE OR REPLACE VIEW daily_booking_counts AS
SELECT
  event_date,
  COUNT(*) as booking_count
FROM bookings
WHERE status NOT IN ('cancelled')
GROUP BY event_date;

-- Function to check date availability
CREATE OR REPLACE FUNCTION check_date_availability(check_date DATE, max_bookings INTEGER DEFAULT 3)
RETURNS TABLE (
  date DATE,
  available_slots INTEGER,
  is_available BOOLEAN
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    check_date as date,
    GREATEST(0, max_bookings - COALESCE(
      (SELECT booking_count FROM daily_booking_counts WHERE event_date = check_date),
      0
    )::INTEGER) as available_slots,
    COALESCE(
      (SELECT booking_count FROM daily_booking_counts WHERE event_date = check_date),
      0
    ) < max_bookings as is_available;
END;
$$ LANGUAGE plpgsql;
