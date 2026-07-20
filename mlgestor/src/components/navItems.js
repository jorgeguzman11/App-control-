import {
  Home,
  MessageCircleQuestion,
  ShoppingCart,
  Package,
  Tag,
  Settings,
} from 'lucide-react'

// Lista única de navegación, reutilizada por el menú lateral (desktop)
// y la barra inferior (móvil). Si agregas una página nueva, agrégala aquí.
export const navItems = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/preguntas', label: 'Preguntas', icon: MessageCircleQuestion },
  { to: '/ordenes', label: 'Órdenes', icon: ShoppingCart },
  { to: '/publicaciones', label: 'Publicaciones', icon: Package },
  { to: '/precios', label: 'Precios', icon: Tag },
  { to: '/configuracion', label: 'Config', icon: Settings },
]
