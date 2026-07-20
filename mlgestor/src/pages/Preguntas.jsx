import { MessageCircleQuestion } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'

export default function Preguntas() {
  return (
    <div>
      <PageHeader
        title="Preguntas"
        description="Responde las preguntas de tus compradores en un solo lugar."
      />
      <EmptyState
        icon={MessageCircleQuestion}
        title="Aún no hay preguntas"
        description="Cuando conectes tu cuenta de MercadoLibre, aquí aparecerán las preguntas pendientes de responder."
      />
    </div>
  )
}
