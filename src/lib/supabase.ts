import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type GalleryItem = {
  id: string;
  created_at: string;
  image_url: string;
  category: "Weddings" | "Couples" | "Family" | "Western Lifestyle";
  title: string;
  description?: string;
};

export type Booking = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  event_type: string;
  date: string;
  location: string;
  message: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
};
