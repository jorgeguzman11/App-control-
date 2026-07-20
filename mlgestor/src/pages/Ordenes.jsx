import { ShoppingCart } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'

export default function Ordenes() {
  return (
    <div>
      <PageHeader
        title="Órdenes"
        description="Gestiona tus ventas: preparación, envío y seguimiento."
      />
      <EmptyState
        icon={ShoppingCart}
        title="Aún no hay órdenes"
        description="Las ventas de tu cuenta de MercadoLibre se mostrarán aquí para que las despaches fácilmente."
      />
    </div>
  )
}
