-- GaganHost Supabase Database Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  subdomain TEXT NOT NULL UNIQUE,
  thumbnail TEXT,
  tech_stack TEXT[] DEFAULT '{}',
  file_path TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'deploying', 'error')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on subdomain for faster lookups
CREATE INDEX IF NOT EXISTS idx_projects_subdomain ON projects(subdomain);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);

-- Create storage bucket for project files
-- This needs to be done via Supabase Dashboard or API:
-- Bucket name: project-files
-- Public: false (private access only)

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policy: Anyone can view active projects
CREATE POLICY "Anyone can view active projects"
  ON projects FOR SELECT
  USING (status = 'active');

-- Create policy: Only authenticated admins can insert/update/delete
-- Note: In production, you should check the user's email against allowed emails
CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  USING (auth.role() = 'authenticated');

-- Create storage policies for project-files bucket
-- These need to be set in Supabase Dashboard under Storage > Policies
-- Or via SQL:

-- Allow authenticated users to upload files
-- INSERT policy for storage.objects
-- Allow public to read files (for deployed projects)
-- SELECT policy for storage.objects

-- Optional: Create a function to validate admin email
-- This should be called via Edge Function in production for security
CREATE OR REPLACE FUNCTION check_admin_email()
RETURNS boolean AS $$
DECLARE
  user_email TEXT;
  allowed_emails TEXT[] := ARRAY['gaganxyz@gmail.com'];
BEGIN
  user_email := auth.jwt() ->> 'email';
  RETURN user_email = ANY(allowed_emails);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Insert sample data (optional)
INSERT INTO projects (name, description, subdomain, tech_stack, status) VALUES
  ('E-Commerce Store', 'A modern online shopping experience with cart and checkout functionality.', 'shop', ARRAY['React', 'Tailwind', 'Stripe'], 'active'),
  ('Restaurant Website', 'Beautiful restaurant website with menu, reservations, and contact form.', 'restaurant', ARRAY['Next.js', 'Framer Motion'], 'active'),
  ('Portfolio Template', 'Clean and minimal portfolio template for creative professionals.', 'portfolio', ARRAY['React', 'GSAP'], 'active')
ON CONFLICT (subdomain) DO NOTHING;
