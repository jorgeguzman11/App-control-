import { PAYMENT_BY_ID } from './constants.js'

// Formatea un monto según la moneda del método de pago.
export function formatMoney(amount, currency) {
  const n = Number(amount) || 0
  const formatted = n.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return currency === 'BS' ? `Bs ${formatted}` : `$ ${formatted}`
}

export function formatByMethod(amount, methodId) {
  const method = PAYMENT_BY_ID[methodId]
  return formatMoney(amount, method ? method.currency : 'USD')
}

// "2026-07-25" -> "25/07/2026"
export function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

// "14:30:00" | "14:30" -> "02:30 PM"
export function formatTime(t) {
  if (!t) return ''
  const [hStr, mStr] = t.split(':')
  let h = parseInt(hStr, 10)
  const ampm = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${String(h).padStart(2, '0')}:${mStr} ${ampm}`
}

export function todayISO() {
  const d = new Date()
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
}

export function nowTime() {
  const d = new Date()
  return d.toTimeString().slice(0, 5)
}

// Lunes de la semana de `iso` (o de hoy) en formato ISO.
export function weekStart(iso) {
  const d = iso ? new Date(iso + 'T00:00:00') : new Date()
  const day = (d.getDay() + 6) % 7 // 0 = lunes
  d.setDate(d.getDate() - day)
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
}

export function isSameDay(iso, ref) {
  return iso === (ref || todayISO())
}

export function isThisWeek(iso, ref) {
  return weekStart(iso) === weekStart(ref)
}
