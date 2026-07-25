import { useMemo, useState } from 'react'
import { useData } from '../context/DataContext.jsx'
import { PAYMENT_METHODS } from '../lib/constants.js'
import { riderStats } from '../lib/report.js'
import { formatByMethod, formatMoney, isSameDay, isThisWeek } from '../lib/format.js'
import Modal from '../components/Modal.jsx'
import RiderForm from '../components/RiderForm.jsx'

export default function Motorizados() {
  const { riders, carreras, addRider, updateRider, removeRider } = useData()
  const [range, setRange] = useState('today') // today | week
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const inRange = (c) => (range === 'today' ? isSameDay(c.fecha) : isThisWeek(c.fecha))

  const stats = useMemo(() => {
    const map = {}
    for (const r of riders) {
      map[r.id] = riderStats(carreras.filter((c) => c.motorizado_id === r.id && inRange(c)))
    }
    return map
  }, [riders, carreras, range])

  const onDelete = async (r) => {
    if (confirm(`¿Eliminar a ${r.nombre}? No se borrarán sus carreras.`)) await removeRider(r.id)
  }

  return (
    <div className="screen">
      <div className="chips">
        <button className={`chip ${range === 'today' ? 'active' : ''}`} onClick={() => setRange('today')}>
          Hoy
        </button>
        <button className={`chip ${range === 'week' ? 'active' : ''}`} onClick={() => setRange('week')}>
          Esta semana
        </button>
      </div>

      <button className="btn" style={{ margin: '4px 0 16px' }} onClick={() => setShowForm(true)}>
        ＋ Nuevo motorizado
      </button>

      {riders.length === 0 ? (
        <div className="empty">
          <div className="ic">👥</div>
          <p>Aún no hay motorizados. Agrega el primero.</p>
        </div>
      ) : (
        riders.map((r) => {
          const s = stats[r.id]
          const active = r.estado === 'Activo'
          return (
            <div className="rider-card" key={r.id}>
              <div className="top">
                <div className="name">{r.nombre}</div>
                <span className={`status-dot ${active ? 'on' : 'off'}`}>
                  <span className="dot" /> {r.estado}
                </span>
              </div>

              <div className="mini-grid">
                <div className="mini">
                  <div className="k">Total carreras</div>
                  <div className="v">{s.total}</div>
                </div>
                <div className="mini">
                  <div className="k">Concretadas / No</div>
                  <div className="v">
                    <span className="g" style={{ color: '#16a34a' }}>{s.concretadas}</span>
                    <span style={{ color: '#94a3b8' }}> / </span>
                    <span style={{ color: '#dc2626' }}>{s.noConcretadas}</span>
                  </div>
                </div>
                <div className="mini">
                  <div className="k">Ingresos $</div>
                  <div className="v">{formatMoney(s.byCurrency.USD, 'USD')}</div>
                </div>
                <div className="mini">
                  <div className="k">Ingresos Bs</div>
                  <div className="v">{formatMoney(s.byCurrency.BS, 'BS')}</div>
                </div>
              </div>

              <div className="pay-lines">
                {PAYMENT_METHODS.map((m) => (
                  <div className="pay-line" key={m.id}>
                    <span className="k">{m.label}</span>
                    <span className="v">{formatByMethod(s.byMethod[m.id], m.id)}</span>
                  </div>
                ))}
              </div>

              <div className="card-actions">
                <button className="btn secondary sm" style={{ flex: 1 }} onClick={() => setEditing(r)}>
                  ✏️ Editar
                </button>
                <button className="btn danger sm" style={{ flex: 1 }} onClick={() => onDelete(r)}>
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          )
        })
      )}

      {showForm && (
        <Modal title="Nuevo motorizado" onClose={() => setShowForm(false)}>
          <RiderForm
            onCancel={() => setShowForm(false)}
            onSubmit={async (data) => {
              await addRider(data)
              setShowForm(false)
            }}
          />
        </Modal>
      )}

      {editing && (
        <Modal title="Editar motorizado" onClose={() => setEditing(null)}>
          <RiderForm
            initial={editing}
            onCancel={() => setEditing(null)}
            onSubmit={async (data) => {
              await updateRider(editing.id, data)
              setEditing(null)
            }}
          />
        </Modal>
      )}
    </div>
  )
}
