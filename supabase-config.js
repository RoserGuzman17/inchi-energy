// supabase-config.js
// REEMPLAZA estos dos valores con los de tu proyecto:
// Supabase Dashboard > Project Settings > API
//
// IMPORTANTE:
// - Usa la "anon key" / "publishable key" para el navegador.
// - NUNCA pongas aquí la service_role key.

const SUPABASE_URL = "https://TU-PROYECTO.supabase.co";
const SUPABASE_ANON_KEY = "TU_ANON_KEY";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
