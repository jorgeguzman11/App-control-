import { supabase, isSupabaseEnabled } from './supabase.js'

// ────────────────────────────────────────────────────────────────
// Capa de datos unificada.
// Si Supabase está configurado, usa las tablas `motorizados` y
// `carreras`. Si no, guarda todo en localStorage (modo local/demo).
// La API pública es idéntica en ambos casos.
// ────────────────────────────────────────────────────────────────

const uid = () =>
  (globalThis.crypto?.randomUUID?.() ??
    'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2))

// ---------- Backend: localStorage ----------
const LS = {
  read(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || []
    } catch {
      return []
    }
  },
  write(key, rows) {
    localStorage.setItem(key, JSON.stringify(rows))
    return rows
  },
}

function localRepo(key) {
  return {
    async list() {
      return LS.read(key)
    },
    async create(data) {
      const rows = LS.read(key)
      const row = { id: uid(), created_at: new Date().toISOString(), ...data }
      LS.write(key, [row, ...rows])
      return row
    },
    async update(id, data) {
      const rows = LS.read(key).map((r) => (r.id === id ? { ...r, ...data } : r))
      LS.write(key, rows)
      return rows.find((r) => r.id === id)
    },
    async remove(id) {
      LS.write(key, LS.read(key).filter((r) => r.id !== id))
    },
  }
}

// ---------- Backend: Supabase ----------
function supabaseRepo(table, orderBy) {
  return {
    async list() {
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .order(orderBy.column, { ascending: orderBy.ascending })
      if (error) throw error
      return data
    },
    async create(data) {
      const { data: row, error } = await supabase
        .from(table)
        .insert(data)
        .select()
        .single()
      if (error) throw error
      return row
    },
    async update(id, data) {
      const { data: row, error } = await supabase
        .from(table)
        .update(data)
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return row
    },
    async remove(id) {
      const { error } = await supabase.from(table).delete().eq('id', id)
      if (error) throw error
    },
  }
}

const build = (table, lsKey, order) =>
  isSupabaseEnabled ? supabaseRepo(table, order) : localRepo(lsKey)

export const ridersRepo = build('motorizados', 'dc_motorizados', {
  column: 'nombre',
  ascending: true,
})

export const carrerasRepo = build('carreras', 'dc_carreras', {
  column: 'created_at',
  ascending: false,
})

export { isSupabaseEnabled }
