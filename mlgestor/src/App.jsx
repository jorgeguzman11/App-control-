import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Preguntas from './pages/Preguntas'
import Ordenes from './pages/Ordenes'
import Publicaciones from './pages/Publicaciones'
import Precios from './pages/Precios'
import Configuracion from './pages/Configuracion'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="preguntas" element={<Preguntas />} />
        <Route path="ordenes" element={<Ordenes />} />
        <Route path="publicaciones" element={<Publicaciones />} />
        <Route path="precios" element={<Precios />} />
        <Route path="configuracion" element={<Configuracion />} />
        {/* Cualquier ruta desconocida vuelve al inicio */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
