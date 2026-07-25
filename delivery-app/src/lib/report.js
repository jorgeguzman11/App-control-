import { PAYMENT_METHODS, PAYMENT_BY_ID } from './constants.js'
import { formatMoney, formatByMethod, formatDate, formatTime, isThisWeek } from './format.js'

// Suma los ingresos de una lista de carreras, por método y por moneda.
// Solo cuentan las carreras concretadas (entrega efectiva de dinero).
export function totals(carreras) {
  const byMethod = Object.fromEntries(PAYMENT_METHODS.map((m) => [m.id, 0]))
  const byCurrency = { USD: 0, BS: 0 }
  for (const c of carreras) {
    if (!c.concretado) continue
    const method = PAYMENT_BY_ID[c.metodo_pago]
    if (!method) continue
    const amount = Number(c.precio) || 0
    byMethod[c.metodo_pago] += amount
    byCurrency[method.currency] += amount
  }
  return { byMethod, byCurrency }
}

export function riderStats(carreras) {
  const concretadas = carreras.filter((c) => c.concretado).length
  return {
    total: carreras.length,
    concretadas,
    noConcretadas: carreras.length - concretadas,
    ...totals(carreras),
  }
}

// Genera el texto del reporte semanal de un motorizado, listo para WhatsApp.
export function buildWeeklyReport(rider, allCarreras, refDate) {
  const carreras = allCarreras
    .filter((c) => c.motorizado_id === rider.id && isThisWeek(c.fecha, refDate))
    .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))

  const s = riderStats(carreras)
  const L = []

  L.push('🛵 *REPORTE SEMANAL DE DELIVERY*')
  L.push(`*Motorizado:* ${rider.nombre}`)
  L.push('━━━━━━━━━━━━━━━━━━')
  L.push(`📊 Carreras realizadas: *${s.total}*`)
  L.push(`✅ Concretadas: *${s.concretadas}*`)
  L.push(`❌ No concretadas: *${s.noConcretadas}*`)
  L.push('')
  L.push('*DETALLE DE CARRERAS*')
  L.push('━━━━━━━━━━━━━━━━━━')

  if (carreras.length === 0) {
    L.push('_Sin carreras registradas esta semana._')
  } else {
    carreras.forEach((c, i) => {
      const method = PAYMENT_BY_ID[c.metodo_pago]
      L.push(`*${i + 1}.* ${formatDate(c.fecha)} · ${formatTime(c.hora)}`)
      L.push(`📦 ${c.producto || '—'}`)
      L.push(`📍 ${c.origen || '—'} → ${c.destino || '—'}`)
      L.push(
        `💵 ${formatByMethod(c.precio, c.metodo_pago)} (${method ? method.label : '—'})`
      )
      L.push(c.concretado ? '✅ Concretado' : '❌ No concretado')
      L.push('')
    })
  }

  L.push('*TOTAL DE INGRESOS POR MÉTODO*')
  L.push('━━━━━━━━━━━━━━━━━━')
  for (const m of PAYMENT_METHODS) {
    L.push(`• ${m.label}: *${formatMoney(s.byMethod[m.id], m.currency)}*`)
  }
  L.push('')
  L.push('*TOTAL DE LA SEMANA*')
  L.push(`💲 Dólares: *${formatMoney(s.byCurrency.USD, 'USD')}*`)
  L.push(`💰 Bolívares: *${formatMoney(s.byCurrency.BS, 'BS')}*`)

  return L.join('\n')
}

// Abre WhatsApp con el reporte. Usa el teléfono del motorizado si existe.
export function sendToWhatsApp(text, phone) {
  const clean = (phone || '').replace(/[^\d]/g, '')
  const base = clean ? `https://wa.me/${clean}` : 'https://wa.me/'
  window.open(`${base}?text=${encodeURIComponent(text)}`, '_blank')
}
