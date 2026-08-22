import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn(
    "Supabase environment variables are missing. Check your .env file."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type InquiryStatus = "new" | "contacted" | "booked" | "closed";

export interface EventInquiryInput {
  full_name: string;
  email: string;
  phone?: string;
  event_type: string;
  event_date?: string;
  event_location?: string;
  preferred_venue?: string;
  guest_count?: string;
  budget?: string;
  message?: string;
}

export async function submitEventInquiry(input: EventInquiryInput) {
  const { data, error } = await supabase
    .from("amara_inquiries")
    .insert([input])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ---------------------------------------------------------------------
// Generic content CRUD — used by the public site (read) and the admin
// dashboard (read/write) for every amara_* content table.
// ---------------------------------------------------------------------

interface ListOptions {
  /** Restrict to published/active rows only (public-facing reads). */
  publicOnly?: boolean;
  /** Column that gates public visibility. Defaults to "is_published". */
  publishedColumn?: string;
  orderBy?: string;
  ascending?: boolean;
}

export async function fetchList<T>(
  table: string,
  {
    publicOnly = false,
    publishedColumn = "is_published",
    orderBy = "sort_order",
    ascending = true,
  }: ListOptions = {}
): Promise<T[]> {
  let query = supabase.from(table).select("*").order(orderBy, { ascending });
  if (publicOnly) {
    query = query.eq(publishedColumn, true);
  }
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as T[];
}

export async function createRow<T>(table: string, values: Partial<T>) {
  const { data, error } = await supabase
    .from(table)
    .insert([values as never])
    .select()
    .single();
  if (error) throw error;
  return data as T;
}

export async function updateRow<T>(
  table: string,
  id: string,
  values: Partial<T>
) {
  const { data, error } = await supabase
    .from(table)
    .update(values as never)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as T;
}

export async function deleteRow(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw error;
}

export async function fetchSingleton<T>(table: string): Promise<T | null> {
  const { data, error } = await supabase.from(table).select("*").maybeSingle();
  if (error) throw error;
  return (data as T) ?? null;
}

export async function fetchBySlug<T>(
  table: string,
  slug: string
): Promise<T | null> {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return (data as T) ?? null;
}

// ---------------------------------------------------------------------
// Auth helpers for the admin dashboard
// ---------------------------------------------------------------------

export async function signInAdmin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signOutAdmin() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/** True if the current session belongs to a row in amara_profiles. */
export async function checkIsAmaraAdmin(): Promise<boolean> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return false;

  const { data, error } = await supabase
    .from("amara_profiles")
    .select("id")
    .eq("id", session.user.id)
    .maybeSingle();

  if (error) return false;
  return Boolean(data);
}
