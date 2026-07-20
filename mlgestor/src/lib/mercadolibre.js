// Utilidades para trabajar con la API de MercadoLibre.
//
// IMPORTANTE (seguridad):
// El intercambio de tokens (client_secret, refresh_token) NO debe hacerse
// desde el navegador. Lo recomendado es manejarlo en un backend seguro, por
// ejemplo una Edge Function de Supabase, y desde aquí solo llamar a ese
// backend o usar un access_token ya obtenido.
//
// Este archivo deja preparadas las funciones base para cuando conectes la API.

const ML_API = 'https://api.mercadolibre.com'

const clientId = import.meta.env.VITE_ML_CLIENT_ID
const redirectUri = import.meta.env.VITE_ML_REDIRECT_URI

// Devuelve la URL a la que se envía al usuario para autorizar la app
// en MercadoLibre (paso 1 del flujo OAuth).
export function getAuthUrl(state = '') {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: clientId ?? '',
    redirect_uri: redirectUri ?? '',
    ...(state ? { state } : {}),
  })
  return `https://auth.mercadolibre.com.ar/authorization?${params.toString()}`
}

// Llamada genérica a la API de MercadoLibre usando un access_token.
export async function mlFetch(path, { accessToken, ...options } = {}) {
  const res = await fetch(`${ML_API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`MercadoLibre ${res.status}: ${detail || res.statusText}`)
  }
  return res.json()
}

// Ejemplos de ayuda (se completan cuando tengas el access_token real):
export const ml = {
  // Datos del usuario/vendedor autenticado
  me: (accessToken) => mlFetch('/users/me', { accessToken }),

  // Preguntas recibidas en las publicaciones del vendedor
  preguntas: (sellerId, accessToken) =>
    mlFetch(`/questions/search?seller_id=${sellerId}`, { accessToken }),

  // Órdenes de venta del vendedor
  ordenes: (sellerId, accessToken) =>
    mlFetch(`/orders/search?seller=${sellerId}`, { accessToken }),

  // Publicaciones (items) del vendedor
  publicaciones: (sellerId, accessToken) =>
    mlFetch(`/users/${sellerId}/items/search`, { accessToken }),
}
