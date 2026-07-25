import { useMemo, useState } from 'react'
import { useData } from '../context/DataContext.jsx'
import { buildWeeklyReport, sendToWhatsApp } from '../lib/report.js'
import { weekStart, formatDate, todayISO } from '../lib/format.js'

export default function Reportes() {
  const { riders, carreras } = useData()
  const [ref, setRef] = useState(todayISO())
  const [openId, setOpenId] = useState(null)

  const start = weekStart(ref)
  const end = useMemo(() => {
    const d = new Date(start + 'T00:00:00')
    d.setDate(d.getDate() + 6)
    return d.toISOString().slice(0, 10)
  }, [start])

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Reporte copiado al portapapeles.')
    } catch {
      alert('No se pudo copiar automáticamente.')
    }
  }

  return (
    <div className="screen">
      <div className="section-title">Reporte semanal</div>
      <div className="card">
        <div className="field" style={{ marginBottom: 8 }}>
          <label>Semana de referencia</label>
          <input type="date" value={ref} onChange={(e) => setRef(e.target.value)} />
        </div>
        <div className="hint" style={{ color: '#64748b', fontSize: 13 }}>
          📅 Del <b>{formatDate(start)}</b> al <b>{formatDate(end)}</b>
        </div>
      </div>

      {riders.length === 0 && (
        <div className="empty">
          <div className="ic">📊</div>
          <p>Registra motorizados y carreras para generar reportes.</p>
        </div>
      )}

      {riders.map((r) => {
        const report = buildWeeklyReport(r, carreras, ref)
        const open = openId === r.id
        const count = carreras.filter(
          (c) => c.motorizado_id === r.id && weekStart(c.fecha) === start
        ).length
        return (
          <div className="card" key={r.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800 }}>{r.nombre}</div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>
                  {count} carrera{count !== 1 ? 's' : ''} esta semana
                </div>
              </div>
              <button
                className="btn ghost sm"
                onClick={() => setOpenId(open ? null : r.id)}
              >
                {open ? 'Ocultar' : 'Ver'}
              </button>
            </div>

            {open && <pre className="report-pre">{report}</pre>}

            <div className="row-2" style={{ marginTop: 10 }}>
              <button className="btn ghost sm" style={{ flex: 1 }} onClick={() => copy(report)}>
                📋 Copiar
              </button>
              <button
                className="btn green sm"
                style={{ flex: 1 }}
                onClick={() => sendToWhatsApp(report, r.telefono)}
              >
                💬 WhatsApp
              </button>
            </div>
            {!r.telefono && (
              <div className="hint" style={{ marginTop: 6 }}>
                Sin teléfono guardado: WhatsApp abrirá para elegir el contacto.
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
