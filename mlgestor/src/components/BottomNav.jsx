import { NavLink } from 'react-router-dom'
import { navItems } from './navItems'

// Barra de navegación inferior, visible solo en móvil.
export default function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95
        backdrop-blur md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="flex items-stretch justify-around">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition-colors
                ${isActive ? 'text-brand-700' : 'text-slate-500 hover:text-slate-800'}`
              }
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
              <span className="truncate">{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
