import { useState } from 'react'
import { RIDER_STATUSES } from '../lib/constants.js'

export default function RiderForm({ initial, onSubmit, onCancel }) {
  const [nombre, setNombre] = useState(initial?.nombre || '')
  const [telefono, setTelefono] = useState(initial?.telefono || '')
  const [estado, setEstado] = useState(initial?.estado || 'Activo')
  const [saving, setSaving] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!nombre.trim()) return alert('Escribe el nombre del motorizado.')
    setSaving(true)
    try {
      await onSubmit({ nombre: nombre.trim(), telefono: telefono.trim(), estado })
    } catch (err) {
      alert('No se pudo guardar: ' + (err.message || err))
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <div className="field">
        <label>Nombre del motorizado</label>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Juan Pérez" />
      </div>
      <div className="field">
        <label>Teléfono (WhatsApp)</label>
        <input
          type="tel"
          inputMode="tel"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          placeholder="Ej: 584141234567"
        />
        <div className="hint">Con código de país, sin + ni espacios. Se usa para enviar el reporte.</div>
      </div>
      <div className="field">
        <label>Estado actual</label>
        <div className="seg">
          {RIDER_STATUSES.map((s) => (
            <button
              type="button"
              key={s}
              className={estado === s ? 'active' : ''}
              style={estado === s ? { background: '#eff6ff', borderColor: '#2563eb', color: '#1d4ed8' } : undefined}
              onClick={() => setEstado(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="row-2" style={{ marginTop: 8 }}>
        <button type="button" className="btn ghost" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}
