-- 1. Tables pehle create karo
CREATE TABLE IF NOT EXISTS flights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  flight_no TEXT NOT NULL,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  departs_at TIMESTAMP WITH TIME ZONE NOT NULL,
  arrives_at TIMESTAMP WITH TIME ZONE NOT NULL,
  base_price DECIMAL NOT NULL
);

CREATE TABLE IF NOT EXISTS seats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  flight_id UUID REFERENCES flights(id) ON DELETE CASCADE,
  seat_number TEXT NOT NULL,
  class TEXT CHECK (class IN ('economy', 'business', 'first')),
  is_available BOOLEAN DEFAULT TRUE,
  extra_fee DECIMAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  flight_id UUID REFERENCES flights(id),
  seat_id UUID REFERENCES seats(id),
  status TEXT DEFAULT 'confirmed',
  pnr_code TEXT UNIQUE DEFAULT upper(substring(md5(random()::text) from 1 for 6)),
  booked_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2. Seed Data (Flights & Seats)
-- Seed 8 Flights with 4 unique routes
INSERT INTO flights (id, flight_no, origin, destination, departs_at, arrives_at, base_price)
VALUES 
(gen_random_uuid(), 'SA101', 'Karachi', 'Dubai', NOW() + interval '1 day', NOW() + interval '1 day 3 hours', 200),
(gen_random_uuid(), 'SA102', 'Karachi', 'London', NOW() + interval '2 days', NOW() + interval '2 days 10 hours', 500),
(gen_random_uuid(), 'SA103', 'Dubai', 'Karachi', NOW() + interval '3 days', NOW() + interval '3 days 3 hours', 220),
(gen_random_uuid(), 'SA104', 'London', 'Karachi', NOW() + interval '4 days', NOW() + interval '4 days 10 hours', 550),
(gen_random_uuid(), 'SA105', 'Karachi', 'Istanbul', NOW() + interval '5 days', NOW() + interval '5 days 6 hours', 300),
(gen_random_uuid(), 'SA106', 'Istanbul', 'Karachi', NOW() + interval '6 days', NOW() + interval '6 days 6 hours', 320),
(gen_random_uuid(), 'SA107', 'Karachi', 'Paris', NOW() + interval '7 days', NOW() + interval '7 days 8 hours', 400),
(gen_random_uuid(), 'SA108', 'Paris', 'Karachi', NOW() + interval '8 days', NOW() + interval '8 days 8 hours', 420)
ON CONFLICT DO NOTHING;

-- Seed Seats (Har flight ke liye 30 seats)
INSERT INTO seats (flight_id, seat_number, class, is_available)
SELECT f.id, 'S' || s.num, 'economy', true
FROM flights f
CROSS JOIN (SELECT generate_series(1, 30) as num) s;

-- 3. RPC Functions (Logic)
CREATE OR REPLACE FUNCTION cancel_booking(p_booking_id UUID)
RETURNS void AS $$
DECLARE v_departs_at TIMESTAMP WITH TIME ZONE;
BEGIN
  SELECT f.departs_at INTO v_departs_at FROM bookings b JOIN flights f ON b.flight_id = f.id WHERE b.id = p_booking_id;
  IF v_departs_at < NOW() + INTERVAL '2 hours' THEN
    RAISE EXCEPTION 'Cannot cancel within 2 hours of departure';
  END IF;
  UPDATE bookings SET status = 'cancelled' WHERE id = p_booking_id;
  UPDATE seats SET is_available = true WHERE id = (SELECT seat_id FROM bookings WHERE id = p_booking_id);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION reserve_seat(p_flight_id uuid, p_seat_id uuid, p_user_id uuid)
RETURNS boolean LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM seats WHERE id = p_seat_id AND is_available = true) THEN
    UPDATE seats SET is_available = false WHERE id = p_seat_id;
    INSERT INTO bookings (user_id, flight_id, seat_id, status) VALUES (p_user_id, p_flight_id, p_seat_id, 'confirmed');
    RETURN true;
  ELSE
    RETURN false;
  END IF;
END;
$$;

CREATE TABLE passengers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  full_name TEXT,
  passport_no TEXT,
  nationality TEXT,
  dob DATE
);

CREATE TABLE reschedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  old_flight_id UUID REFERENCES flights(id),
  new_flight_id UUID REFERENCES flights(id),
  requested_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  fee_charged DECIMAL
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own bookings" ON bookings 
FOR ALL USING (auth.uid() = user_id);
-- Baaki tables (flights, seats) ke liye 'SELECT' policy public rakho
ALTER TABLE flights ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view flights" ON flights FOR SELECT USING (true);