import { useMemo } from 'react'
import { useData } from '../context/DataContext.jsx'
import { PAYMENT_METHODS } from '../lib/constants.js'
import { totals } from '../lib/report.js'
import { formatMoney, formatByMethod, isSameDay } from '../lib/format.js'
import { isSupabaseEnabled } from '../lib/storage.js'

export default function Dashboard({ setTab }) {
  const { carreras, riders } = useData()

  const today = useMemo(() => carreras.filter((c) => isSameDay(c.fecha)), [carreras])
  const concretadas = today.filter((c) => c.concretado).length
  const t = useMemo(() => totals(today), [today])
  const activos = riders.filter((r) => r.estado === 'Activo').length

  return (
    <div className="screen">
      {!isSupabaseEnabled && (
        <div className="banner">
          Modo local: los datos se guardan en este dispositivo. Configura Supabase para
          sincronizar entre teléfonos.
        </div>
      )}

      <div className="section-title">Resumen de hoy</div>
      <div className="stat-grid">
        <div className="stat accent">
          <div className="label">Carreras de hoy</div>
          <div className="value">{today.length}</div>
        </div>
        <div className="stat">
          <div className="label">Concretadas</div>
          <div className="value" style={{ color: '#16a34a' }}>
            {concretadas}<span style={{ fontSize: 15, color: '#94a3b8' }}> / {today.length}</span>
          </div>
        </div>
        <div className="stat">
          <div className="label">Ingresos en $</div>
          <div className="value sm">{formatMoney(t.byCurrency.USD, 'USD')}</div>
        </div>
        <div className="stat">
          <div className="label">Ingresos en Bs</div>
          <div className="value sm">{formatMoney(t.byCurrency.BS, 'BS')}</div>
        </div>
      </div>

      <div className="section-title">Ingresos por método (hoy)</div>
      <div className="card">
        <div className="pay-lines">
          {PAYMENT_METHODS.map((m) => (
            <div className="pay-line" key={m.id}>
              <span className="k">{m.label}</span>
              <span className="v">{formatByMethod(t.byMethod[m.id], m.id)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section-title">Motorizados</div>
      <div className="stat-grid">
        <div className="stat">
          <div className="label">Activos ahora</div>
          <div className="value">{activos}</div>
        </div>
        <div className="stat">
          <div className="label">Registrados</div>
          <div className="value">{riders.length}</div>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <button className="btn secondary" onClick={() => setTab('reportes')}>
          📊 Ver reportes semanales
        </button>
      </div>
    </div>
  )
}
