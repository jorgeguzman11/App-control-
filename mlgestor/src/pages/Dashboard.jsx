import {
  MessageCircleQuestion,
  ShoppingCart,
  Package,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'

// Tarjeta de métrica del panel.
function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
          <Icon className="h-5 w-5" />
        </div>
        {hint && (
          <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-600">
            <ArrowUpRight className="h-3.5 w-3.5" />
            {hint}
          </span>
        )}
      </div>
      <p className="mt-3 text-2xl font-semibold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  // Datos de ejemplo. Reemplázalos con consultas reales a Supabase / MercadoLibre.
  const stats = [
    { icon: ShoppingCart, label: 'Órdenes hoy', value: '12', hint: '+8%' },
    { icon: MessageCircleQuestion, label: 'Preguntas sin responder', value: '5' },
    { icon: Package, label: 'Publicaciones activas', value: '48' },
    { icon: TrendingUp, label: 'Ventas del mes', value: '$1.240' },
  ]

  return (
    <div>
      <PageHeader
        title="Inicio"
        description="Resumen de tu operación en MercadoLibre."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-1 font-semibold text-slate-900">Actividad reciente</h3>
          <p className="text-sm text-slate-500">
            Aquí verás las últimas ventas, preguntas y cambios de precio cuando
            conectes tu cuenta.
          </p>
        </div>
        <div className="card">
          <h3 className="mb-1 font-semibold text-slate-900">Pendientes</h3>
          <p className="text-sm text-slate-500">
            Tareas del equipo: responder preguntas, despachar órdenes y revisar
            precios de la competencia.
          </p>
        </div>
      </div>
    </div>
  )
}
