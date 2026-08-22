import { useCallback, useEffect, useState } from "react";
import { createRow, deleteRow, fetchList, updateRow } from "../lib/supabaseClient";

interface WithId {
  id: string;
}

export function useAdminResource<T extends WithId>(
  table: string,
  orderBy: string = "sort_order"
) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchList<T>(table, { orderBy, ascending: true });
      setItems(rows);
    } catch (err) {
      console.error(err);
      setError("Unable to load this content.");
    } finally {
      setLoading(false);
    }
  }, [table, orderBy]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function create(values: Partial<T>) {
    const row = await createRow<T>(table, values);
    await refresh();
    return row;
  }

  async function update(id: string, values: Partial<T>) {
    const row = await updateRow<T>(table, id, values);
    await refresh();
    return row;
  }

  async function remove(id: string) {
    await deleteRow(table, id);
    await refresh();
  }

  return { items, loading, error, refresh, create, update, remove };
}
