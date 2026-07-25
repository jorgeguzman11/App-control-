import { useMemo, useState } from 'react'
import { useData } from '../context/DataContext.jsx'
import { PAYMENT_METHODS, STATUSES } from '../lib/constants.js'
import Modal from '../components/Modal.jsx'
import CarreraCard from '../components/CarreraCard.jsx'
import CarreraForm from '../components/CarreraForm.jsx'

export default function Carreras({ editing, setEditing }) {
  const { carreras, riders, updateCarrera, removeCarrera } = useData()
  const [q, setQ] = useState('')
  const [rider, setRider] = useState('all')
  const [fecha, setFecha] = useState('')
  const [estado, setEstado] = useState('all')
  const [metodo, setMetodo] = useState('all')
  const [concretado, setConcretado] = useState('all')

  const nameOf = useMemo(
    () => Object.fromEntries(riders.map((r) => [r.id, r.nombre])),
    [riders]
  )

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return carreras.filter((c) => {
      if (rider !== 'all' && c.motorizado_id !== rider) return false
      if (fecha && c.fecha !== fecha) return false
      if (estado !== 'all' && c.estado !== estado) return false
      if (metodo !== 'all' && c.metodo_pago !== metodo) return false
      if (concretado === 'yes' && !c.concretado) return false
      if (concretado === 'no' && c.concretado) return false
      if (term) {
        const hay = `${c.producto} ${c.origen} ${c.destino} ${nameOf[c.motorizado_id] || ''}`.toLowerCase()
        if (!hay.includes(term)) return false
      }
      return true
    })
  }, [carreras, q, rider, fecha, estado, metodo, concretado, nameOf])

  const onDelete = async (c) => {
    if (confirm('¿Eliminar esta carrera?')) await removeCarrera(c.id)
  }

  const anyFilter = rider !== 'all' || fecha || estado !== 'all' || metodo !== 'all' || concretado !== 'all' || q

  return (
    <div className="screen">
      <div className="search-box">
        <span>🔎</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por producto, ubicación o motorizado…"
        />
      </div>

      <div className="chips">
        <button className={`chip ${rider === 'all' ? 'active' : ''}`} onClick={() => setRider('all')}>
          Todos
        </button>
        {riders.map((r) => (
          <button key={r.id} className={`chip ${rider === r.id ? 'active' : ''}`} onClick={() => setRider(r.id)}>
            {r.nombre}
          </button>
        ))}
      </div>

      <div className="chips">
        <button className={`chip ${estado === 'all' ? 'active' : ''}`} onClick={() => setEstado('all')}>
          Estado: todos
        </button>
        {STATUSES.map((s) => (
          <button key={s.id} className={`chip ${estado === s.id ? 'active' : ''}`} onClick={() => setEstado(s.id)}>
            {s.id}
          </button>
        ))}
      </div>

      <div className="chips">
        <button className={`chip ${metodo === 'all' ? 'active' : ''}`} onClick={() => setMetodo('all')}>
          Pago: todos
        </button>
        {PAYMENT_METHODS.map((m) => (
          <button key={m.id} className={`chip ${metodo === m.id ? 'active' : ''}`} onClick={() => setMetodo(m.id)}>
            {m.label}
          </button>
        ))}
      </div>

      <div className="chips">
        <button className={`chip ${concretado === 'all' ? 'active' : ''}`} onClick={() => setConcretado('all')}>
          Concretado: todos
        </button>
        <button className={`chip ${concretado === 'yes' ? 'active' : ''}`} onClick={() => setConcretado('yes')}>
          ✅ Concretadas
        </button>
        <button className={`chip ${concretado === 'no' ? 'active' : ''}`} onClick={() => setConcretado('no')}>
          ❌ No concretadas
        </button>
      </div>

      <div className="field" style={{ margin: '4px 0 8px' }}>
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      </div>

      <div className="section-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>{filtered.length} carrera{filtered.length !== 1 ? 's' : ''}</span>
        {anyFilter && (
          <button
            style={{ color: '#2563eb', fontWeight: 800, fontSize: 12 }}
            onClick={() => {
              setQ(''); setRider('all'); setFecha(''); setEstado('all'); setMetodo('all'); setConcretado('all')
            }}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="ic">🛵</div>
          <p>No hay carreras que coincidan.</p>
        </div>
      ) : (
        filtered.map((c) => (
          <CarreraCard
            key={c.id}
            carrera={c}
            riderName={nameOf[c.motorizado_id] || 'Sin motorizado'}
            onEdit={setEditing}
            onDelete={onDelete}
          />
        ))
      )}

      {editing && (
        <Modal title="Editar carrera" onClose={() => setEditing(null)}>
          <CarreraForm
            riders={riders}
            initial={editing}
            onCancel={() => setEditing(null)}
            onSubmit={async (data) => {
              await updateCarrera(editing.id, data)
              setEditing(null)
            }}
          />
        </Modal>
      )}
    </div>
  )
}
