"use server";

import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  if (!_client) _client = createClient(supabaseUrl, supabaseAnonKey);
  return _client;
}

export async function uploadImage(formData: FormData) {
  const db = getClient();
  if (!db) return { success: false, error: "Database not connected" };

  const file = formData.get("file") as File;
  if (!file) return { success: false, error: "No file provided" };

  const fileExt = file.name.split(".").pop();
  const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
  const filePath = `uploads/${fileName}`;

  const { error } = await db.storage
    .from("media")
    .upload(filePath, file);

  if (error) {
    return { success: false, error: error.message };
  }

  const { data: { publicUrl } } = db.storage
    .from("media")
    .getPublicUrl(filePath);

  return { success: true, url: publicUrl };
}

// ──────────────────────────────────────────────
// BOOKINGS
// ──────────────────────────────────────────────
export async function submitBooking(data: {
  name: string; email: string; phone?: string;
  event_type?: string; date?: string; location?: string; message?: string;
}) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("bookings").insert([data]);
  revalidatePath("/admin/bookings");
  return { success: !error, error: error?.message };
}

export async function getBookings() {
  const db = getClient();
  if (!db) return { success: true, data: [] };
  const { data, error } = await db.from("bookings").select("*").order("created_at", { ascending: false });
  return { success: !error, data: data ?? [], error: error?.message };
}

export async function deleteBooking(id: string) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("bookings").delete().eq("id", id);
  revalidatePath("/admin/bookings");
  return { success: !error, error: error?.message };
}

export async function updateBooking(id: string, data: Partial<{
  name: string; email: string; phone: string; event_type: string; date: string; location: string; message: string;
}>) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("bookings").update(data).eq("id", id);
  revalidatePath("/admin/bookings");
  return { success: !error, error: error?.message };
}

// ──────────────────────────────────────────────
// GALLERY
// ──────────────────────────────────────────────
export async function getGalleryItems() {
  const db = getClient();
  if (!db) return { success: true, data: [] };
  const { data, error } = await db.from("gallery").select("*").order("created_at", { ascending: false });
  return { success: !error, data: data ?? [], error: error?.message };
}

export async function addGalleryItem(data: { title: string; image_url: string; category: string }) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("gallery").insert([data]);
  revalidatePath("/admin/gallery"); revalidatePath("/gallery");
  return { success: !error, error: error?.message };
}

export async function deleteGalleryItem(id: string) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("gallery").delete().eq("id", id);
  revalidatePath("/admin/gallery"); revalidatePath("/gallery");
  return { success: !error, error: error?.message };
}

export async function updateGalleryItem(id: string, data: Partial<{
  title: string; image_url: string; category: string;
}>) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("gallery").update(data).eq("id", id);
  revalidatePath("/admin/gallery"); revalidatePath("/gallery");
  return { success: !error, error: error?.message };
}

// ──────────────────────────────────────────────
// SERVICES
// ──────────────────────────────────────────────
export async function getServices() {
  const db = getClient();
  if (!db) return { success: true, data: [] };
  const { data, error } = await db.from("services").select("*").order("created_at", { ascending: false });
  return { success: !error, data: data ?? [], error: error?.message };
}

export async function addService(data: { name: string; price: number; description?: string; features?: string; image_url?: string }) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("services").insert([data]);
  revalidatePath("/admin/services"); revalidatePath("/services");
  return { success: !error, error: error?.message };
}

export async function deleteService(id: string) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("services").delete().eq("id", id);
  revalidatePath("/admin/services"); revalidatePath("/services");
  return { success: !error, error: error?.message };
}

export async function updateService(id: string, data: Partial<{
  name: string; price: number; description: string; features: string; image_url: string;
}>) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("services").update(data).eq("id", id);
  revalidatePath("/admin/services"); revalidatePath("/services");
  return { success: !error, error: error?.message };
}

// ──────────────────────────────────────────────
// LEADS (Chatbot)
// ──────────────────────────────────────────────
export async function submitChatbotLead(data: {
  name?: string; email?: string; phone?: string;
  event_type?: string; event_date?: string; location?: string; preference?: string;
}) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("leads").insert([data]);
  revalidatePath("/admin/leads");
  return { success: !error, error: error?.message };
}

export async function getLeads() {
  const db = getClient();
  if (!db) return { success: true, data: [] };
  const { data, error } = await db.from("leads").select("*").order("created_at", { ascending: false });
  return { success: !error, data: data ?? [], error: error?.message };
}

export async function deleteLead(id: string) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("leads").delete().eq("id", id);
  revalidatePath("/admin/leads");
  return { success: !error, error: error?.message };
}

export async function updateLead(id: string, data: Partial<{
  name: string; email: string; phone: string; event_type: string; event_date: string; location: string; preference: string;
}>) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("leads").update(data).eq("id", id);
  revalidatePath("/admin/leads");
  return { success: !error, error: error?.message };
}

// ──────────────────────────────────────────────
// TESTIMONIALS
// ──────────────────────────────────────────────
export async function getTestimonials() {
  const db = getClient();
  if (!db) return { success: true, data: [] };
  const { data, error } = await db.from("testimonials").select("*").order("created_at", { ascending: false });
  return { success: !error, data: data ?? [], error: error?.message };
}

export async function addTestimonial(data: {
  client_name: string; quote: string; session_type?: string; location?: string; is_featured?: boolean;
}) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("testimonials").insert([data]);
  revalidatePath("/admin/testimonials"); revalidatePath("/");
  return { success: !error, error: error?.message };
}

export async function deleteTestimonial(id: string) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("testimonials").delete().eq("id", id);
  revalidatePath("/admin/testimonials"); revalidatePath("/");
  return { success: !error, error: error?.message };
}

export async function updateTestimonial(id: string, data: Partial<{
  client_name: string; quote: string; session_type: string; location: string; is_featured: boolean;
}>) {
  const db = getClient();
  if (!db) return { success: false, error: "No DB" };
  const { error } = await db.from("testimonials").update(data).eq("id", id);
  revalidatePath("/admin/testimonials"); revalidatePath("/");
  return { success: !error, error: error?.message };
}

// ──────────────────────────────────────────────
// DASHBOARD STATS
// ──────────────────────────────────────────────
export async function getDashboardStats() {
  const db = getClient();
  if (!db) return { success: true, stats: { bookings: 0, leads: 0, gallery: 0, services: 0, testimonials: 0 } };

  const [bRes, lRes, gRes, sRes, tRes] = await Promise.all([
    db.from("bookings").select("id", { count: "exact", head: true }),
    db.from("leads").select("id", { count: "exact", head: true }),
    db.from("gallery").select("id", { count: "exact", head: true }),
    db.from("services").select("id", { count: "exact", head: true }),
    db.from("testimonials").select("id", { count: "exact", head: true }),
  ]);

  return {
    success: true,
    stats: {
      bookings: bRes.count ?? 0,
      leads: lRes.count ?? 0,
      gallery: gRes.count ?? 0,
      services: sRes.count ?? 0,
      testimonials: tRes.count ?? 0,
    }
  };
}
