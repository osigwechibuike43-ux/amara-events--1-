import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { InquiryStatus, supabase } from "../lib/supabaseClient";
import { InquiryRow } from "../types";

const statusOptions: InquiryStatus[] = ["new", "contacted", "booked", "closed"];

const statusStyles: Record<InquiryStatus, string> = {
  new: "bg-gold/15 text-gold-dim",
  contacted: "bg-blue-100 text-blue-700",
  booked: "bg-green-100 text-green-700",
  closed: "bg-charcoal/10 text-charcoal/50",
};

export function AdminInquiries() {
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from("amara_inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setInquiries((data as InquiryRow[]) ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: InquiryStatus) {
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
    await supabase.from("amara_inquiries").update({ status }).eq("id", id);
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-light text-charcoal sm:text-3xl">
        Inquiries
      </h1>
      <p className="mt-2 font-sans text-sm text-charcoal/60">
        Every enquiry submitted through the contact form.
      </p>

      <div className="mt-8">
        {loading ? (
          <p className="font-sans text-sm text-charcoal/50">Loading…</p>
        ) : inquiries.length === 0 ? (
          <p className="font-sans text-sm text-charcoal/50">
            No enquiries have come in yet.
          </p>
        ) : (
          <ul className="divide-y divide-charcoal/10 border-t border-charcoal/10">
            {inquiries.map((inquiry) => {
              const expanded = expandedId === inquiry.id;
              return (
                <li key={inquiry.id} className="py-5">
                  <button
                    onClick={() =>
                      setExpandedId(expanded ? null : inquiry.id)
                    }
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-sans text-sm font-semibold text-charcoal">
                        {inquiry.full_name}{" "}
                        <span className="font-normal text-charcoal/50">
                          — {inquiry.event_type}
                        </span>
                      </p>
                      <p className="truncate font-sans text-xs text-charcoal/50">
                        {inquiry.email}
                        {inquiry.event_date ? ` · ${inquiry.event_date}` : ""}
                        {inquiry.event_location ? ` · ${inquiry.event_location}` : ""}
                      </p>
                    </div>
                    <div className="flex flex-none items-center gap-3">
                      <span
                        className={`px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest2 ${statusStyles[inquiry.status]}`}
                      >
                        {inquiry.status}
                      </span>
                      {expanded ? (
                        <ChevronUp size={16} strokeWidth={1.5} />
                      ) : (
                        <ChevronDown size={16} strokeWidth={1.5} />
                      )}
                    </div>
                  </button>

                  {expanded && (
                    <div className="mt-4 grid gap-4 border border-charcoal/10 bg-white p-5 sm:grid-cols-2">
                      <div>
                        <p className="font-sans text-xs uppercase tracking-widest2 text-charcoal/40">
                          Phone
                        </p>
                        <p className="font-sans text-sm text-charcoal">
                          {inquiry.phone || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="font-sans text-xs uppercase tracking-widest2 text-charcoal/40">
                          Preferred Venue
                        </p>
                        <p className="font-sans text-sm text-charcoal">
                          {inquiry.preferred_venue || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="font-sans text-xs uppercase tracking-widest2 text-charcoal/40">
                          Guest Count
                        </p>
                        <p className="font-sans text-sm text-charcoal">
                          {inquiry.guest_count || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="font-sans text-xs uppercase tracking-widest2 text-charcoal/40">
                          Budget
                        </p>
                        <p className="font-sans text-sm text-charcoal">
                          {inquiry.budget || "—"}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="font-sans text-xs uppercase tracking-widest2 text-charcoal/40">
                          Message
                        </p>
                        <p className="mt-1 font-sans text-sm leading-relaxed text-charcoal/80">
                          {inquiry.message || "—"}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="font-sans text-xs uppercase tracking-widest2 text-charcoal/40">
                          Status
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {statusOptions.map((option) => (
                            <button
                              key={option}
                              onClick={() => updateStatus(inquiry.id, option)}
                              className={`px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest2 transition-colors ${
                                inquiry.status === option
                                  ? "bg-charcoal text-ivory"
                                  : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
