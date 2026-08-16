/*
# Create Medicinal Plant Identification Database

## Overview
This migration creates the database schema for a medicinal plant identification app.
The app allows users to browse a catalog of medicinal plants, identify plants by photo,
and save their identification history.

## New Tables

### plants
Stores the catalog of medicinal plants with their properties.
- `id` (uuid, primary key)
- `scientific_name` (text, not null) - Latin binomial name
- `common_name` (text, not null) - Common English name
- `family` (text) - Botanical family
- `description` (text, not null) - General description of the plant
- `medicinal_properties` (text[], not null) - Array of medicinal properties
- `diseases_treated` (text[], not null) - Array of diseases/conditions it helps treat
- `preparation_methods` (text[], not null) - How to prepare the plant medicinally
- `image_url` (text, not null) - Primary image URL
- `habitat` (text) - Where the plant grows naturally
- `caution` (text) - Safety warnings and contraindications
- `category` (text, not null) - Category tag (e.g., "herb", "tree", "flower")
- `created_at` (timestamptz)

### identifications
Stores the user's plant identification history (photos they've identified).
- `id` (uuid, primary key)
- `plant_id` (uuid, foreign key to plants) - The identified plant
- `image_uri` (text, not null) - The photo the user took/uploaded
- `confidence` (numeric, not null) - Confidence score 0-100
- `notes` (text) - Optional user notes
- `identified_at` (timestamptz) - When identification occurred

## Security
- RLS enabled on both tables.
- This is a single-tenant app (no sign-in), so policies allow anon + authenticated
  to read the public plant catalog and to create/read/update/delete their own
  identification history. Plant catalog is read-only for everyone.

## Important Notes
1. The plants table is a public catalog - anyone can read, nobody can write
   through the API (writes are done via migrations/SQL only).
2. The identifications table allows full CRUD for anon + authenticated since
   there is no user authentication in this app.
3. All arrays use PostgreSQL text[] type for flexible property lists.
*/

-- Create plants table
CREATE TABLE IF NOT EXISTS plants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scientific_name text NOT NULL,
  common_name text NOT NULL,
  family text,
  description text NOT NULL,
  medicinal_properties text[] NOT NULL DEFAULT '{}',
  diseases_treated text[] NOT NULL DEFAULT '{}',
  preparation_methods text[] NOT NULL DEFAULT '{}',
  image_url text NOT NULL,
  habitat text,
  caution text,
  category text NOT NULL DEFAULT 'herb',
  created_at timestamptz DEFAULT now()
);

-- Create identifications table
CREATE TABLE IF NOT EXISTS identifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plant_id uuid REFERENCES plants(id) ON DELETE CASCADE,
  image_uri text NOT NULL,
  confidence numeric NOT NULL DEFAULT 0,
  notes text,
  identified_at timestamptz DEFAULT now()
);

-- Enable RLS on both tables
ALTER TABLE plants ENABLE ROW LEVEL SECURITY;
ALTER TABLE identifications ENABLE ROW LEVEL SECURITY;

-- Plants: read-only for everyone (public catalog)
DROP POLICY IF EXISTS "anon_read_plants" ON plants;
CREATE POLICY "anon_read_plants" ON plants FOR SELECT
  TO anon, authenticated USING (true);

-- Identifications: full CRUD for anon + authenticated (single-tenant, no auth)
DROP POLICY IF EXISTS "anon_select_identifications" ON identifications;
CREATE POLICY "anon_select_identifications" ON identifications FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_identifications" ON identifications;
CREATE POLICY "anon_insert_identifications" ON identifications FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_identifications" ON identifications;
CREATE POLICY "anon_update_identifications" ON identifications FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_identifications" ON identifications;
CREATE POLICY "anon_delete_identifications" ON identifications FOR DELETE
  TO anon, authenticated USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_plants_common_name ON plants (common_name);
CREATE INDEX IF NOT EXISTS idx_plants_category ON plants (category);
CREATE INDEX IF NOT EXISTS idx_identifications_identified_at ON identifications (identified_at DESC);
CREATE INDEX IF NOT EXISTS idx_identifications_plant_id ON identifications (plant_id);
