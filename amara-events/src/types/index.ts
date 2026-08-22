export interface NavItem {
  label: string;
  href: string;
}

/** Base fields shared by every admin-manageable content row. */
interface BaseRow {
  id: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceRow extends BaseRow {
  title: string;
  slug: string;
  description: string;
  image_url: string | null;
  is_published: boolean;
}

export interface EventRow extends BaseRow {
  title: string;
  slug: string;
  location: string;
  category: string;
  event_year: string | null;
  image_url: string | null;
  summary: string;
  details: string[];
  is_published: boolean;
}

export interface TestimonialRow extends BaseRow {
  quote: string;
  client_name: string;
  event_type: string | null;
  location: string | null;
  is_published: boolean;
}

export interface JournalPostRow extends BaseRow {
  title: string;
  slug: string;
  category: string | null;
  excerpt: string;
  body: string;
  read_time: string | null;
  image_url: string | null;
  is_published: boolean;
}

export interface ProcessStepRow extends BaseRow {
  step_number: string;
  title: string;
  description: string;
}

export interface StatRow extends BaseRow {
  value: number;
  suffix: string;
  label: string;
}

export interface CultureEntryRow extends BaseRow {
  name: string;
  heading: string;
  description: string;
}

export interface VenueRow extends BaseRow {
  name: string;
  city: string;
  description: string;
  capacity: string | null;
  image_url: string | null;
  is_active: boolean;
}

export interface WeddingStyleRow extends BaseRow {
  title: string;
  image_url: string | null;
  is_published: boolean;
}

export interface SettingsRow {
  id: number;
  contact_email: string | null;
  contact_phone: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  updated_at: string;
}

export interface LegalPageRow {
  id: string;
  slug: string;
  title: string;
  content: string;
  updated_at: string;
  created_at: string;
}

export interface InquiryRow {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  event_type: string;
  event_date: string | null;
  event_location: string | null;
  preferred_venue: string | null;
  guest_count: string | null;
  budget: string | null;
  message: string | null;
  status: "new" | "contacted" | "booked" | "closed";
  created_at: string;
}
