-- Allow unauthenticated (guest) users to create bookings
DROP POLICY IF EXISTS "Users can create own bookings" ON bookings;
CREATE POLICY "Public can create bookings" ON bookings FOR INSERT WITH CHECK (true);

-- Allow unauthenticated (guest) users to create orders
DROP POLICY IF EXISTS "Users can create own orders" ON orders;
CREATE POLICY "Public can create orders" ON orders FOR INSERT WITH CHECK (true);

-- Allow unauthenticated users to create order items
DROP POLICY IF EXISTS "Users can create own order items" ON order_items; -- Assuming this might exist or creating new
CREATE POLICY "Public can create order items" ON order_items FOR INSERT WITH CHECK (true);

-- Add service_name to bookings in case service_id is missing (for static services)
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS service_name TEXT;

-- Ensure service_id is nullable (it should be by default, but ensuring)
ALTER TABLE bookings ALTER COLUMN service_id DROP NOT NULL;

-- Ensure user_id is nullable for guest bookings
ALTER TABLE bookings ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE orders ALTER COLUMN user_id DROP NOT NULL;
