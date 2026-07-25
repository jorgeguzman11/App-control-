import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!login(code)) {
      setError(true)
      setCode('')
    }
  }

  return (
    <div className="login">
      <div className="logo">🛵</div>
      <h1>Delivery Control</h1>
      <p>Gestión de carreras y motorizados</p>
      <form className="box" onSubmit={submit}>
        <div className="field">
          <input
            type="password"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setError(false)
            }}
            placeholder="Clave de acceso"
            autoFocus
            style={error ? { borderColor: '#dc2626' } : undefined}
          />
          {error && (
            <div className="hint" style={{ color: '#dc2626' }}>
              Clave incorrecta. Intenta de nuevo.
            </div>
          )}
        </div>
        <button type="submit" className="btn">
          Ingresar
        </button>
      </form>
    </div>
  )
}
