import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL || "";
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

/**
 * Optional Postgres schema to route requests to. The Sviluppiamo temporary
 * preview injects this so the app reaches its own isolated schema on a shared
 * database; left empty everywhere else (self-hosting, the downloaded ZIP), it
 * falls back to the default "public" schema — so this is fully backward
 * compatible with an ordinary Supabase project.
 */
const schema = import.meta.env.VITE_SUPABASE_SCHEMA || "";

/**
 * Optional project-scoped access token. The Sviluppiamo preview injects this
 * when a real anon key is used for the gateway: the token is sent as
 * "Authorization: Bearer <token>" so PostgREST reads the project's isolation
 * claim from it, while `anonKey` above satisfies the gateway. Empty everywhere
 * else, so a normal Supabase project behaves exactly as before.
 */
const accessToken = import.meta.env.VITE_SUPABASE_ACCESS_TOKEN || "";

/**
 * True when this app has been connected to a Supabase project.
 *
 * Check this before rendering anything that claims to save data. An app that
 * reports success while storing nothing is worse than one that says it is not
 * connected yet.
 */
export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * The Supabase client, or null when the app is not connected yet.
 *
 * The anon key is PUBLIC by design — it is safe in the browser bundle. Access
 * is controlled by Row Level Security on the database, never by hiding the key.
 */
const clientOptions: {
  db?: { schema: string };
  global?: { headers: Record<string, string> };
} = {};
if (schema) clientOptions.db = { schema };
if (accessToken) clientOptions.global = { headers: { Authorization: "Bearer " + accessToken } };

export const supabase = isSupabaseConfigured
  ? createClient(
      url as string,
      anonKey as string,
      Object.keys(clientOptions).length ? clientOptions : undefined,
    )
  : null;

/**
 * Unwrap a Supabase response, throwing on error.
 *
 * Supabase returns { data, error } and does NOT throw. A denied read comes
 * back as an empty array with an error object, so code that ignores `error`
 * silently renders "no results" for what is actually a failure — the single
 * most common way a data-backed app looks fine and is broken. Always go
 * through this helper.
 */
export async function must<T>(
  query: PromiseLike<{ data: T | null; error: { message: string } | null }>,
): Promise<T> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  if (data === null) throw new Error("Nessun dato restituito dal database.");
  return data;
}

// Reading and writing tables: use useRecords from "@/lib/records".
