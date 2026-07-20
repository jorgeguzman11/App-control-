import { NavLink } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { navItems } from './navItems'

// Menú lateral para escritorio. Se puede colapsar para ganar espacio.
export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`hidden md:flex md:flex-col md:shrink-0 md:border-r md:border-slate-200 md:bg-white
        md:transition-[width] md:duration-200 ${collapsed ? 'md:w-16' : 'md:w-60'}`}
    >
      {/* Encabezado / logo */}
      <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white">
          ml
        </div>
        {!collapsed && (
          <span className="truncate text-base font-semibold text-slate-800">
            mlgestor
          </span>
        )}
      </div>

      {/* Enlaces */}
      <nav className="flex flex-1 flex-col gap-1 p-2">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors
              ${
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              } ${collapsed ? 'justify-center' : ''}`
            }
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Botón para colapsar / expandir */}
      <button
        onClick={onToggle}
        className="m-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium
          text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
      >
        {collapsed ? (
          <PanelLeftOpen className="h-5 w-5 shrink-0" />
        ) : (
          <>
            <PanelLeftClose className="h-5 w-5 shrink-0" />
            <span>Colapsar</span>
          </>
        )}
      </button>
    </aside>
  )
}
