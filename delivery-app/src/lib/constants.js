// Métodos de pago soportados. `currency` agrupa los totales por moneda.
export const PAYMENT_METHODS = [
  { id: 'efectivo_usd', label: 'Efectivo USD', short: 'USD', currency: 'USD', symbol: '$' },
  { id: 'efectivo_bs', label: 'Efectivo Bolívares', short: 'Bs', currency: 'BS', symbol: 'Bs' },
  { id: 'usdt', label: 'USDT', short: 'USDT', currency: 'USD', symbol: '$' },
  { id: 'pago_movil', label: 'Pago Móvil', short: 'P. Móvil', currency: 'BS', symbol: 'Bs' },
]

export const PAYMENT_BY_ID = Object.fromEntries(PAYMENT_METHODS.map((m) => [m.id, m]))

// Estados de una carrera + color asociado para los indicadores.
export const STATUSES = [
  { id: 'Pendiente', color: '#b45309', bg: '#fef3c7' },
  { id: 'En ruta', color: '#1d4ed8', bg: '#dbeafe' },
  { id: 'Entregado', color: '#15803d', bg: '#dcfce7' },
  { id: 'Cancelado', color: '#b91c1c', bg: '#fee2e2' },
]

export const STATUS_BY_ID = Object.fromEntries(STATUSES.map((s) => [s.id, s]))

// Estado actual del motorizado.
export const RIDER_STATUSES = ['Activo', 'Inactivo']
