import { useCallback, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Read and write the app's tables through these helpers, never by keeping
 * your own copy of the data.
 *
 *   const bookings = useRecords<Booking>("bookings", { orderBy: "date" });
 *   bookings.rows       // what the database holds, [] when not connected
 *   bookings.connected  // false until a Supabase project is connected
 *   bookings.loading / bookings.error
 *   await bookings.add({ name, date })   // throws if it was not saved
 *   await bookings.update(id, { status: "confirmed" })
 *   await bookings.remove(id)
 *
 * Never seed sample rows into the list and never add a row before the
 * database has returned it: a business owner must only ever see what is
 * really stored.
 */

/** "not_connected": no database yet. "database": the database refused or failed. */
export class RecordsError extends Error {
  code: "not_connected" | "database";
  constructor(code: "not_connected" | "database", message: string) {
    super(message);
    this.name = "RecordsError";
    this.code = code;
  }
}

export type ListOptions = {
  /** Column to sort by; defaults to created_at. */
  orderBy?: string;
  ascending?: boolean;
  /** Equality filters, e.g. { date: "2026-12-05" }. */
  eq?: Record<string, string | number | boolean>;
};

type Row = { id: string };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Client = any;

function need(client: Client | null): Client {
  if (!client) throw new RecordsError("not_connected", "Database not connected");
  return client;
}

export async function listRecords<T extends Row>(client: Client | null, table: string, opts: ListOptions = {}): Promise<T[]> {
  let query = need(client).from(table).select("*");
  for (const [column, value] of Object.entries(opts.eq ?? {})) query = query.eq(column, value);
  query = query.order(opts.orderBy ?? "created_at", { ascending: opts.ascending ?? true });
  const { data, error } = await query;
  if (error) throw new RecordsError("database", error.message);
  return (data ?? []) as T[];
}

export async function addRecord<T extends Row>(client: Client | null, table: string, values: Partial<T>): Promise<T> {
  const clean: Record<string, unknown> = { ...values };
  if (!clean.id) delete clean.id; // the database generates it
  const { data, error } = await need(client).from(table).insert([clean]).select().single();
  if (error) throw new RecordsError("database", error.message);
  if (!data) throw new RecordsError("database", "The database did not return the saved row");
  return data as T;
}

export async function updateRecord<T extends Row>(client: Client | null, table: string, id: string, values: Partial<T>): Promise<T> {
  const { data, error } = await need(client).from(table).update(values).eq("id", id).select().single();
  if (error) throw new RecordsError("database", error.message);
  if (!data) throw new RecordsError("database", "The database did not return the updated row");
  return data as T;
}

export async function removeRecord(client: Client | null, table: string, id: string): Promise<void> {
  const { error } = await need(client).from(table).delete().eq("id", id);
  if (error) throw new RecordsError("database", error.message);
}

/** A table as React state that only ever holds what the database holds. */
export function useRecords<T extends Row>(table: string, opts: ListOptions = {}) {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const key = JSON.stringify(opts);

  const reload = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setRows([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      setRows(await listRecords<T>(supabase, table, JSON.parse(key) as ListOptions));
    } catch (e) {
      setRows([]);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [table, key]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const add = useCallback(async (values: Partial<T>) => {
    const row = await addRecord<T>(supabase, table, values);
    setRows((prev) => [...prev, row]);
    return row;
  }, [table]);

  const update = useCallback(async (id: string, values: Partial<T>) => {
    const row = await updateRecord<T>(supabase, table, id, values);
    setRows((prev) => prev.map((r) => (r.id === id ? row : r)));
    return row;
  }, [table]);

  const remove = useCallback(async (id: string) => {
    await removeRecord(supabase, table, id);
    setRows((prev) => prev.filter((r) => r.id !== id));
  }, [table]);

  return { rows, loading, error, connected: isSupabaseConfigured, reload, add, update, remove };
}
