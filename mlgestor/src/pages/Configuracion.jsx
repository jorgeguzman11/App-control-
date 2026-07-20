import { CheckCircle2, XCircle, Database, LinkIcon } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { isSupabaseConfigured } from '../lib/supabase'

// Fila que muestra el estado de una conexión (conectada / sin configurar).
function StatusRow({ icon: Icon, title, description, ok }) {
  return (
    <div className="card flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-slate-900">{title}</p>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <span
        className={`inline-flex shrink-0 items-center gap-1 text-sm font-medium ${
          ok ? 'text-emerald-600' : 'text-slate-400'
        }`}
      >
        {ok ? (
          <>
            <CheckCircle2 className="h-4 w-4" /> Conectado
          </>
        ) : (
          <>
            <XCircle className="h-4 w-4" /> Sin configurar
          </>
        )}
      </span>
    </div>
  )
}

export default function Configuracion() {
  return (
    <div>
      <PageHeader
        title="Configuración"
        description="Conecta tus servicios y ajusta las preferencias del equipo."
      />

      <div className="flex flex-col gap-3">
        <StatusRow
          icon={Database}
          title="Supabase"
          description="Base de datos y backend de la aplicación."
          ok={isSupabaseConfigured}
        />
        <StatusRow
          icon={LinkIcon}
          title="MercadoLibre"
          description="Conecta tu cuenta para sincronizar órdenes, preguntas y publicaciones."
          ok={false}
        />
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Para conectar Supabase, copia el archivo <code>.env.example</code> a{' '}
        <code>.env</code> y coloca tus claves. Reinicia el servidor de desarrollo
        después de cambiar el <code>.env</code>.
      </p>
    </div>
  )
}
