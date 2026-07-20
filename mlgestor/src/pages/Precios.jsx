import { Tag } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'

export default function Precios() {
  return (
    <div>
      <PageHeader
        title="Precios"
        description="Controla y ajusta los precios de tus publicaciones."
      />
      <EmptyState
        icon={Tag}
        title="Aún no hay reglas de precio"
        description="Podrás definir precios, márgenes y comparar con la competencia una vez conectada tu cuenta."
      />
    </div>
  )
}
