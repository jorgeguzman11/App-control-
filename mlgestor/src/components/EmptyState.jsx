// Estado vacío reutilizable, para mostrar cuando aún no hay datos.
export default function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-3 py-12 text-center">
      {Icon && (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <div>
        <p className="font-medium text-slate-800">{title}</p>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
    </div>
  )
}
