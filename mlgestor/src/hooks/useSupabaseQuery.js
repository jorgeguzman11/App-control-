import { useEffect, useState } from 'react'

// Hook genérico para leer datos de Supabase.
// Uso:
//   const { data, loading, error } = useSupabaseQuery(
//     () => supabase.from('ordenes').select('*').order('fecha', { ascending: false })
//   )
//
// Recibe una función que devuelve una promesa de Supabase ({ data, error }).
export function useSupabaseQuery(queryFn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true
    setLoading(true)
    setError(null)

    Promise.resolve(queryFn())
      .then(({ data, error }) => {
        if (!activo) return
        if (error) setError(error)
        else setData(data)
      })
      .catch((err) => activo && setError(err))
      .finally(() => activo && setLoading(false))

    return () => {
      activo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}
