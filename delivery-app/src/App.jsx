import { useState } from 'react'
import { useAuth } from './context/AuthContext.jsx'
import { useData } from './context/DataContext.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Carreras from './pages/Carreras.jsx'
import Motorizados from './pages/Motorizados.jsx'
import Reportes from './pages/Reportes.jsx'
import BottomNav from './components/BottomNav.jsx'
import Modal from './components/Modal.jsx'
import CarreraForm from './components/CarreraForm.jsx'

const TITLES = {
  dashboard: 'Delivery Control',
  carreras: 'Carreras',
  motorizados: 'Motorizados',
  reportes: 'Reportes',
}

export default function App() {
  const { authed, logout } = useAuth()
  const { riders, loading, error, addCarrera } = useData()
  const [tab, setTab] = useState('dashboard')
  const [showNew, setShowNew] = useState(false)
  const [editing, setEditing] = useState(null)

  if (!authed) return <Login />

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>{TITLES[tab]}</h1>
          <div className="sub">Gestión de delivery</div>
        </div>
        <button className="btn ghost sm" onClick={logout}>
          Salir
        </button>
      </header>

      {loading ? (
        <div className="spinner" />
      ) : error ? (
        <div className="screen">
          <div className="banner" style={{ background: '#fef2f2', borderColor: '#fecaca', color: '#b91c1c' }}>
            {error}
          </div>
        </div>
      ) : (
        <>
          {tab === 'dashboard' && <Dashboard setTab={setTab} />}
          {tab === 'carreras' && <Carreras editing={editing} setEditing={setEditing} />}
          {tab === 'motorizados' && <Motorizados />}
          {tab === 'reportes' && <Reportes />}
        </>
      )}

      {/* Botón flotante para registrar nueva carrera */}
      {(tab === 'dashboard' || tab === 'carreras') && !loading && (
        <button className="fab" onClick={() => setShowNew(true)} aria-label="Nueva carrera">
          ＋
        </button>
      )}

      <BottomNav tab={tab} setTab={setTab} />

      {showNew && (
        <Modal title="Registrar carrera" onClose={() => setShowNew(false)}>
          <CarreraForm
            riders={riders}
            onCancel={() => setShowNew(false)}
            onSubmit={async (data) => {
              await addCarrera(data)
              setShowNew(false)
              setTab('carreras')
            }}
          />
        </Modal>
      )}
    </div>
  )
}
