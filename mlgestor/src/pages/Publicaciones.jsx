import { Package } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'

export default function Publicaciones() {
  return (
    <div>
      <PageHeader
        title="Publicaciones"
        description="Administra tu catálogo: stock, estado y detalles de cada producto."
      />
      <EmptyState
        icon={Package}
        title="Aún no hay publicaciones"
        description="Aquí verás tus productos publicados en MercadoLibre para editarlos y controlar el stock."
      />
    </div>
  )
}
