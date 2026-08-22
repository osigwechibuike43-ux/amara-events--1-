import { useEffect, useState } from "react";
import { fetchList } from "../lib/supabaseClient";

interface UseContentListOptions {
  orderBy?: string;
  publishedColumn?: string;
}

/**
 * Fetches a published/active content list for the public site. Falls back
 * to an empty array on error so a Supabase hiccup never crashes a section.
 */
export function useContentList<T>(
  table: string,
  { orderBy = "sort_order", publishedColumn = "is_published" }: UseContentListOptions = {}
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const rows = await fetchList<T>(table, {
          publicOnly: true,
          publishedColumn,
          orderBy,
        });
        if (!cancelled) setData(rows);
      } catch (err) {
        if (!cancelled) {
          console.error(`Failed to load ${table}`, err);
          setError("Unable to load content right now.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  return { data, loading, error };
}
