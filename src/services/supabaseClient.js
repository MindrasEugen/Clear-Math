import { createClient } from '@supabase/supabase-js';

/**
 * Client Supabase per l'autenticazione e la sincronizzazione cloud dei progressi.
 * Il login e la sincronizzazione sono opzionali: se le variabili d'ambiente non
 * sono configurate, l'app deve continuare a funzionare in localStorage-only.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        // true: necessario perché il link di reset password reindirizza qui
        // con il token di recovery nell'URL (nessun altro flusso OAuth in uso).
        detectSessionInUrl: true
      }
    })
  : null;

export default supabase;
