import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

export const STORAGE_BUCKET = 'complaint-images';

export async function invokeRaqeebApi(action, payload = {}) {
  if (!supabase) {
    const missing = [
      !supabaseUrl && 'VITE_SUPABASE_URL',
      !supabaseAnonKey && 'VITE_SUPABASE_ANON_KEY',
    ].filter(Boolean);
    throw new Error(
      `Supabase is not configured in this build (missing: ${missing.join(', ')}). Ensure they are set in .env (local) or Vercel Environment Variables and redeploy.`,
    );
  }

  const { data, error } = await supabase.functions.invoke('raqeeb-api', {
    body: { action, ...payload },
  });

  if (error) {
    let message = error.message || 'Unable to reach RAQEEB service.';
    try {
      const ctx = error.context;
      if (ctx && typeof ctx.json === 'function') {
        const parsed = await ctx.json();
        if (parsed?.error) message = parsed.error;
      }
    } catch {
      // keep default error message
    }
    throw new Error(message);
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data;
}
