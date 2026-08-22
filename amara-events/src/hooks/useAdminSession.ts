import { useEffect, useState } from "react";
import { checkIsAmaraAdmin, supabase } from "../lib/supabaseClient";

type SessionStatus = "loading" | "authenticated" | "unauthenticated";

export function useAdminSession() {
  const [status, setStatus] = useState<SessionStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    async function evaluate() {
      const isAdmin = await checkIsAmaraAdmin();
      if (!cancelled) setStatus(isAdmin ? "authenticated" : "unauthenticated");
    }

    evaluate();

    const { data: subscription } = supabase.auth.onAuthStateChange(() => {
      evaluate();
    });

    return () => {
      cancelled = true;
      subscription.subscription.unsubscribe();
    };
  }, []);

  return status;
}
