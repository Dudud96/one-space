import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  rawUrl && rawKey && !rawUrl.includes('YOUR_PROJECT') && rawUrl.startsWith('http')
);

export const supabase = createClient(
  isSupabaseConfigured ? rawUrl! : 'https://placeholder.supabase.co',
  isSupabaseConfigured ? rawKey! : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy',
  { realtime: { params: { eventsPerSecond: 10 } } }
);
