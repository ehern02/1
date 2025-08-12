/*
  # Create contact inquiries table

  1. New Tables
    - `contact_inquiries`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `phone` (text, optional)
      - `subject` (text, required)
      - `message` (text, required)
      - `property_interest` (text, optional)
      - `check_in` (date, optional)
      - `check_out` (date, optional)
      - `guests` (integer, optional)
      - `status` (text, default 'new')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `contact_inquiries` table
    - Add policy for inserting new inquiries (public access)
    - Add policy for reading inquiries (authenticated users only)
*/

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  property_interest text,
  check_in date,
  check_out date,
  guests integer,
  status text DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'closed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert contact inquiries (public form submission)
CREATE POLICY "Anyone can submit contact inquiries"
  ON contact_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users can read contact inquiries (for admin/staff)
CREATE POLICY "Authenticated users can read contact inquiries"
  ON contact_inquiries
  FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users can update contact inquiries (for admin/staff)
CREATE POLICY "Authenticated users can update contact inquiries"
  ON contact_inquiries
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS contact_inquiries_created_at_idx ON contact_inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS contact_inquiries_status_idx ON contact_inquiries(status);
CREATE INDEX IF NOT EXISTS contact_inquiries_email_idx ON contact_inquiries(email);