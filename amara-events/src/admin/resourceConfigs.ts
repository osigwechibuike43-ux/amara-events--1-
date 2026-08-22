export type FieldType =
  | "text"
  | "textarea"
  | "long-textarea"
  | "number"
  | "boolean"
  | "image"
  | "array-lines";

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  helpText?: string;
}

export interface ResourceConfig {
  table: string;
  resourceLabel: string;
  titleKey: string;
  subtitleKey?: string;
  imageKey?: string;
  publishedKey?: string; // e.g. "is_published" or "is_active" — omit if none
  orderBy?: string;
  fields: FieldConfig[];
}

export const resourceConfigs: Record<string, ResourceConfig> = {
  services: {
    table: "amara_services",
    resourceLabel: "Services",
    titleKey: "title",
    subtitleKey: "description",
    imageKey: "image_url",
    publishedKey: "is_published",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "image_url", label: "Image URL", type: "image" },
      { key: "sort_order", label: "Sort Order", type: "number" },
      { key: "is_published", label: "Published", type: "boolean" },
    ],
  },
  events: {
    table: "amara_events",
    resourceLabel: "Recent Celebrations",
    titleKey: "title",
    subtitleKey: "location",
    imageKey: "image_url",
    publishedKey: "is_published",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "location", label: "Location", type: "text" },
      { key: "category", label: "Category", type: "text" },
      { key: "event_year", label: "Year", type: "text" },
      { key: "image_url", label: "Image URL", type: "image" },
      { key: "summary", label: "Summary", type: "textarea" },
      {
        key: "details",
        label: "Details (one per line)",
        type: "array-lines",
      },
      { key: "sort_order", label: "Sort Order", type: "number" },
      { key: "is_published", label: "Published", type: "boolean" },
    ],
  },
  testimonials: {
    table: "amara_testimonials",
    resourceLabel: "Testimonials",
    titleKey: "client_name",
    subtitleKey: "quote",
    publishedKey: "is_published",
    fields: [
      { key: "quote", label: "Quote", type: "textarea", required: true },
      { key: "client_name", label: "Client Name", type: "text", required: true },
      { key: "event_type", label: "Event Type", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "sort_order", label: "Sort Order", type: "number" },
      { key: "is_published", label: "Published", type: "boolean" },
    ],
  },
  journal: {
    table: "amara_journal_posts",
    resourceLabel: "Journal Posts",
    titleKey: "title",
    subtitleKey: "category",
    imageKey: "image_url",
    publishedKey: "is_published",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "category", label: "Category", type: "text" },
      { key: "excerpt", label: "Excerpt", type: "textarea" },
      {
        key: "body",
        label: "Body",
        type: "long-textarea",
        helpText: "Separate paragraphs with a blank line.",
      },
      { key: "read_time", label: "Read Time", type: "text" },
      { key: "image_url", label: "Image URL", type: "image" },
      { key: "sort_order", label: "Sort Order", type: "number" },
      { key: "is_published", label: "Published", type: "boolean" },
    ],
  },
  process: {
    table: "amara_process_steps",
    resourceLabel: "Process Steps",
    titleKey: "title",
    subtitleKey: "step_number",
    fields: [
      { key: "step_number", label: "Step Number", type: "text", required: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "sort_order", label: "Sort Order", type: "number" },
    ],
  },
  stats: {
    table: "amara_stats",
    resourceLabel: "Stats",
    titleKey: "label",
    subtitleKey: "value",
    fields: [
      { key: "value", label: "Value", type: "number", required: true },
      { key: "suffix", label: "Suffix", type: "text" },
      { key: "label", label: "Label", type: "text", required: true },
      { key: "sort_order", label: "Sort Order", type: "number" },
    ],
  },
  culture: {
    table: "amara_culture_entries",
    resourceLabel: "Culture Entries",
    titleKey: "name",
    subtitleKey: "heading",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "heading", label: "Heading", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "sort_order", label: "Sort Order", type: "number" },
    ],
  },
  venues: {
    table: "amara_venues",
    resourceLabel: "Venues",
    titleKey: "name",
    subtitleKey: "city",
    imageKey: "image_url",
    publishedKey: "is_active",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "city", label: "City", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "capacity", label: "Capacity", type: "text" },
      { key: "image_url", label: "Image URL", type: "image" },
      { key: "sort_order", label: "Sort Order", type: "number" },
      { key: "is_active", label: "Active", type: "boolean" },
    ],
  },
  "wedding-styles": {
    table: "amara_wedding_styles",
    resourceLabel: "Wedding Showcase Styles",
    titleKey: "title",
    imageKey: "image_url",
    publishedKey: "is_published",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "image_url", label: "Image URL", type: "image" },
      { key: "sort_order", label: "Sort Order", type: "number" },
      { key: "is_published", label: "Published", type: "boolean" },
    ],
  },
};
