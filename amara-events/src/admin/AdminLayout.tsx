import {
  BarChart3,
  BookOpen,
  Building2,
  FileText,
  Gem,
  Globe2,
  Heart,
  Inbox,
  LayoutDashboard,
  ListChecks,
  LogOut,
  MessageSquareQuote,
  Settings,
  Sparkles,
} from "lucide-react";
import { NavLink, Navigate, Outlet } from "react-router-dom";
import { useAdminSession } from "../hooks/useAdminSession";
import { signOutAdmin } from "../lib/supabaseClient";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { to: "/admin/services", label: "Services", icon: Gem },
  { to: "/admin/events", label: "Recent Celebrations", icon: Sparkles },
  { to: "/admin/wedding-styles", label: "Wedding Styles", icon: Heart },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { to: "/admin/journal", label: "Journal", icon: BookOpen },
  { to: "/admin/process", label: "Process Steps", icon: ListChecks },
  { to: "/admin/stats", label: "Stats", icon: BarChart3 },
  { to: "/admin/culture", label: "Culture", icon: Globe2 },
  { to: "/admin/venues", label: "Venues", icon: Building2 },
  { to: "/admin/legal", label: "Legal Pages", icon: FileText },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminLayout() {
  const session = useAdminSession();

  if (session === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory font-sans text-sm text-charcoal/50">
        Loading…
      </div>
    );
  }

  if (session === "unauthenticated") {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-ivory">
      <aside className="hidden w-64 flex-none flex-col border-r border-charcoal/10 bg-white px-5 py-8 lg:flex">
        <p className="px-2 font-display text-xl tracking-[0.02em] text-charcoal">
          AMARA
          <span className="ml-2 align-middle font-sans text-[10px] font-semibold uppercase tracking-widest2 text-gold-dim">
            Admin
          </span>
        </p>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 font-sans text-sm transition-colors ${
                  isActive
                    ? "bg-charcoal text-ivory"
                    : "text-charcoal/70 hover:bg-charcoal/5"
                }`
              }
            >
              <Icon size={16} strokeWidth={1.5} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => signOutAdmin()}
          className="mt-4 flex items-center gap-3 px-3 py-2.5 font-sans text-sm text-charcoal/60 transition-colors hover:text-charcoal"
        >
          <LogOut size={16} strokeWidth={1.5} />
          Sign Out
        </button>
      </aside>

      <main className="flex-1 overflow-x-hidden px-6 py-10 sm:px-10 lg:px-14">
        <Outlet />
      </main>
    </div>
  );
}
