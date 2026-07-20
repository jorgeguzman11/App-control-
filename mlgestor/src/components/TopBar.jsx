import { useLocation } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { navItems } from './navItems'

// Barra superior. En móvil muestra el nombre de la app;
// en cualquier tamaño muestra el título de la sección actual.
export default function TopBar() {
  const { pathname } = useLocation()
  const current =
    navItems.find((item) =>
      item.end ? pathname === item.to : pathname.startsWith(item.to),
    ) ?? navItems[0]

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur">
      <div className="flex items-center gap-2">
        {/* Marca visible solo en móvil (en desktop ya está en el Sidebar) */}
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-700 text-xs font-bold text-white md:hidden">
          ml
        </div>
        <h1 className="text-base font-semibold text-slate-800">{current.label}</h1>
      </div>

      <button
        className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        title="Notificaciones"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-700" />
      </button>
    </header>
  )
}
