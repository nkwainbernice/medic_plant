import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables are not set. The app will not be able to connect to the database.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Plant = {
  id: string;
  scientific_name: string;
  common_name: string;
  family: string | null;
  description: string;
  medicinal_properties: string[];
  diseases_treated: string[];
  preparation_methods: string[];
  image_url: string;
  habitat: string | null;
  caution: string | null;
  category: string;
  created_at: string;
};

export type Identification = {
  id: string;
  plant_id: string | null;
  image_uri: string;
  confidence: number;
  notes: string | null;
  identified_at: string;
  plant?: Plant | null;
};
