import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { InquiryRow } from "../types";

export function AdminDashboardHome() {
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("amara_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setInquiries((data as InquiryRow[]) ?? []);
        setLoading(false);
      });
  }, []);

  const counts = {
    new: inquiries.filter((i) => i.status === "new").length,
    contacted: inquiries.filter((i) => i.status === "contacted").length,
    booked: inquiries.filter((i) => i.status === "booked").length,
    closed: inquiries.filter((i) => i.status === "closed").length,
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-light text-charcoal sm:text-3xl">
        Welcome Back
      </h1>
      <p className="mt-2 font-sans text-sm text-charcoal/60">
        A quick look at where your enquiries stand.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(
          [
            ["New", counts.new],
            ["Contacted", counts.contacted],
            ["Booked", counts.booked],
            ["Closed", counts.closed],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="border border-charcoal/10 bg-white p-6">
            <p className="font-display text-3xl font-light text-charcoal">
              {loading ? "—" : value}
            </p>
            <p className="mt-1 font-sans text-xs uppercase tracking-widest2 text-charcoal/50">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest2 text-charcoal/60">
            Recent Enquiries
          </h2>
          <Link
            to="/admin/inquiries"
            className="font-sans text-xs font-semibold uppercase tracking-widest2 text-gold-dim hover:text-charcoal"
          >
            View All
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-charcoal/10 border-t border-charcoal/10">
          {inquiries.slice(0, 5).map((inquiry) => (
            <li key={inquiry.id} className="flex items-center justify-between py-4">
              <div>
                <p className="font-sans text-sm font-semibold text-charcoal">
                  {inquiry.full_name}
                </p>
                <p className="font-sans text-xs text-charcoal/50">
                  {inquiry.event_type}
                  {inquiry.event_date ? ` · ${inquiry.event_date}` : ""}
                </p>
              </div>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-widest2 text-charcoal/40">
                {inquiry.status}
              </span>
            </li>
          ))}
          {!loading && inquiries.length === 0 && (
            <li className="py-4 font-sans text-sm text-charcoal/50">
              No enquiries yet.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
