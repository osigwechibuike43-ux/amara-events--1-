import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { signInAdmin } from "../lib/supabaseClient";
import { useAdminSession } from "../hooks/useAdminSession";

export function AdminLogin() {
  const session = useAdminSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (session === "authenticated") {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await signInAdmin(email, password);
    } catch (err) {
      console.error(err);
      setError("That email and password combination wasn't recognised.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-6">
      <div className="w-full max-w-sm">
        <p className="text-center font-display text-2xl tracking-[0.02em] text-ivory">
          AMARA
          <span className="ml-2 align-middle font-sans text-[10px] font-semibold uppercase tracking-widest2 text-gold-soft">
            Admin
          </span>
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-5 border border-ivory/10 p-8"
        >
          <label className="flex flex-col gap-2">
            <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
              Email
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-editorial border-ivory/25 text-ivory focus:border-gold"
              autoFocus
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
              Password
            </span>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field-editorial border-ivory/25 text-ivory focus:border-gold"
            />
          </label>

          {error && (
            <p className="font-sans text-sm text-red-300">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-fill mt-2 justify-center disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
