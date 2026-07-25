const TABS = [
  { id: 'dashboard', label: 'Inicio', ic: '🏠' },
  { id: 'carreras', label: 'Carreras', ic: '🛵' },
  { id: 'motorizados', label: 'Motorizados', ic: '👥' },
  { id: 'reportes', label: 'Reportes', ic: '📊' },
]

export default function BottomNav({ tab, setTab }) {
  return (
    <nav className="nav">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={tab === t.id ? 'active' : ''}
          onClick={() => setTab(t.id)}
        >
          <span className="ic">{t.ic}</span>
          {t.label}
        </button>
      ))}
    </nav>
  )
}
