import { PAYMENT_BY_ID, STATUS_BY_ID } from '../lib/constants.js'
import { formatByMethod, formatDate, formatTime } from '../lib/format.js'

export default function CarreraCard({ carrera, riderName, onEdit, onDelete }) {
  const method = PAYMENT_BY_ID[carrera.metodo_pago]
  const status = STATUS_BY_ID[carrera.estado]

  return (
    <div className={`carrera ${carrera.concretado ? 'done' : 'fail'}`}>
      <div className="head">
        <div>
          <div className="rider">{riderName}</div>
          <div className="when">
            {formatDate(carrera.fecha)} · {formatTime(carrera.hora)}
          </div>
        </div>
        {status && (
          <span className="badge" style={{ background: status.bg, color: status.color }}>
            {status.id}
          </span>
        )}
      </div>

      {carrera.producto && <div className="product">📦 {carrera.producto}</div>}

      <div className="route">
        <span className="loc">📍 {carrera.origen || '—'}</span>
        <span className="arrow">→</span>
        <span className="loc">🏁 {carrera.destino || '—'}</span>
      </div>

      <div className="meta">
        <span className="price">{formatByMethod(carrera.precio, carrera.metodo_pago)}</span>
        {method && <span className="badge method">{method.label}</span>}
        <span className={`badge ${carrera.concretado ? 'yes' : 'no'}`}>
          {carrera.concretado ? '✅ Concretado' : '❌ No concretado'}
        </span>
      </div>

      {(onEdit || onDelete) && (
        <div className="card-actions">
          {onEdit && (
            <button className="btn secondary sm" onClick={() => onEdit(carrera)} style={{ flex: 1 }}>
              ✏️ Editar
            </button>
          )}
          {onDelete && (
            <button className="btn danger sm" onClick={() => onDelete(carrera)} style={{ flex: 1 }}>
              🗑️ Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  )
}
