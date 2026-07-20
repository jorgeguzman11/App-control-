import { createClient } from '@supabase/supabase-js'

// Las claves se leen de las variables de entorno (archivo .env).
// En Vite deben empezar por "VITE_" para estar disponibles en el navegador.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Aviso claro en consola si faltan las claves (error común al empezar).
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[mlgestor] Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. ' +
      'Copia .env.example a .env y coloca tus claves de Supabase.',
  )
}

// Cliente único de Supabase para toda la app.
export const supabase = createClient(
  supabaseUrl ?? '',
  supabaseAnonKey ?? '',
)

// Utilidad simple para saber si la conexión está configurada.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
