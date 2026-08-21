// supabase-config.js
// REEMPLAZA estos dos valores con los de tu proyecto:
// Supabase Dashboard > Project Settings > API
//
// IMPORTANTE:
// - Usa la "anon key" / "publishable key" para el navegador.
// - NUNCA pongas aquí la service_role key.

const SUPABASE_URL = "https://fkhkfwytrozeaeetihok.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_3Q6Rk-C2bs_o3YWzHWGVGA_GUOpqefZ";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
