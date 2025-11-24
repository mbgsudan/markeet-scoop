
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Using Anon key for client-side operations
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper to access service role if absolutely needed (Warning: Exposed in client)
// Ideally, restricted admin operations should be handled via RLS policies or Edge Functions.
export const supabaseAdmin = createClient(supabaseUrl, import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY);

export default supabase;
