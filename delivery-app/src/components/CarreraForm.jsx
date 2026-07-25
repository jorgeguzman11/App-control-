import { useState } from 'react'
import { PAYMENT_METHODS, STATUSES } from '../lib/constants.js'
import { todayISO, nowTime } from '../lib/format.js'

const empty = (riders) => ({
  motorizado_id: riders[0]?.id || '',
  fecha: todayISO(),
  hora: nowTime(),
  producto: '',
  origen: '',
  destino: '',
  precio: '',
  metodo_pago: PAYMENT_METHODS[0].id,
  concretado: true,
  estado: 'Pendiente',
})

// Formulario ordenado: Nombre → Fecha → Hora → Producto → Origen →
// Destino → Precio → Método de pago → Concretado → Estado.
export default function CarreraForm({ riders, initial, onSubmit, onCancel }) {
  const [f, setF] = useState(() => (initial ? { ...initial } : empty(riders)))
  const [saving, setSaving] = useState(false)
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!f.motorizado_id) return alert('Selecciona un motorizado.')
    setSaving(true)
    try {
      await onSubmit({
        motorizado_id: f.motorizado_id,
        fecha: f.fecha,
        hora: f.hora,
        producto: f.producto.trim(),
        origen: f.origen.trim(),
        destino: f.destino.trim(),
        precio: Number(f.precio) || 0,
        metodo_pago: f.metodo_pago,
        concretado: f.concretado,
        estado: f.estado,
      })
    } catch (err) {
      alert('No se pudo guardar: ' + (err.message || err))
      setSaving(false)
    }
  }

  if (riders.length === 0) {
    return (
      <div className="empty">
        <div className="ic">👥</div>
        <p>Primero registra un motorizado en la pestaña "Motorizados".</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit}>
      <div className="field">
        <label>Motorizado</label>
        <select value={f.motorizado_id} onChange={set('motorizado_id')}>
          {riders.map((r) => (
            <option key={r.id} value={r.id}>{r.nombre}</option>
          ))}
        </select>
      </div>

      <div className="row-2">
        <div className="field">
          <label>Fecha</label>
          <input type="date" value={f.fecha} onChange={set('fecha')} required />
        </div>
        <div className="field">
          <label>Hora</label>
          <input type="time" value={f.hora} onChange={set('hora')} required />
        </div>
      </div>

      <div className="field">
        <label>Producto / Descripción</label>
        <input
          value={f.producto}
          onChange={set('producto')}
          placeholder="Ej: Comida, medicinas, encomienda…"
        />
      </div>

      <div className="field">
        <label>Ubicación Origen</label>
        <input
          value={f.origen}
          onChange={set('origen')}
          placeholder="Ej: Calle Principal, frente a farmacia XYZ"
        />
      </div>

      <div className="field">
        <label>Ubicación Destino</label>
        <input
          value={f.destino}
          onChange={set('destino')}
          placeholder="Ej: Avenida Central, entrada del edificio"
        />
      </div>

      <div className="field">
        <label>Precio / Tarifa</label>
        <input
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          value={f.precio}
          onChange={set('precio')}
          placeholder="0.00"
        />
      </div>

      <div className="field">
        <label>Método de Pago</label>
        <select value={f.metodo_pago} onChange={set('metodo_pago')}>
          {PAYMENT_METHODS.map((m) => (
            <option key={m.id} value={m.id}>{m.label}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>¿Concretado? (entrega completada)</label>
        <div className="toggle-row">
          <button
            type="button"
            className={f.concretado ? 'on-yes' : ''}
            onClick={() => setF((p) => ({ ...p, concretado: true }))}
          >
            ✅ Sí
          </button>
          <button
            type="button"
            className={!f.concretado ? 'on-no' : ''}
            onClick={() => setF((p) => ({ ...p, concretado: false }))}
          >
            ❌ No
          </button>
        </div>
      </div>

      <div className="field">
        <label>Estado</label>
        <div className="seg">
          {STATUSES.map((s) => (
            <button
              type="button"
              key={s.id}
              className={f.estado === s.id ? 'active' : ''}
              style={
                f.estado === s.id
                  ? { background: s.bg, borderColor: s.color, color: s.color }
                  : undefined
              }
              onClick={() => setF((p) => ({ ...p, estado: s.id }))}
            >
              {s.id}
            </button>
          ))}
        </div>
      </div>

      <div className="row-2" style={{ marginTop: 8 }}>
        <button type="button" className="btn ghost" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}
