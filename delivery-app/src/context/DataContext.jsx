import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { ridersRepo, carrerasRepo } from '../lib/storage.js'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [riders, setRiders] = useState([])
  const [carreras, setCarreras] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const [r, c] = await Promise.all([ridersRepo.list(), carrerasRepo.list()])
      setRiders(r)
      setCarreras(c)
      setError(null)
    } catch (e) {
      setError(e.message || 'Error al cargar los datos')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  // ----- Motorizados -----
  const addRider = useCallback(async (data) => {
    const row = await ridersRepo.create(data)
    setRiders((prev) => [...prev, row].sort((a, b) => a.nombre.localeCompare(b.nombre)))
    return row
  }, [])

  const updateRider = useCallback(async (id, data) => {
    const row = await ridersRepo.update(id, data)
    setRiders((prev) =>
      prev.map((r) => (r.id === id ? row : r)).sort((a, b) => a.nombre.localeCompare(b.nombre))
    )
    return row
  }, [])

  const removeRider = useCallback(async (id) => {
    await ridersRepo.remove(id)
    setRiders((prev) => prev.filter((r) => r.id !== id))
  }, [])

  // ----- Carreras -----
  const addCarrera = useCallback(async (data) => {
    const row = await carrerasRepo.create(data)
    setCarreras((prev) => [row, ...prev])
    return row
  }, [])

  const updateCarrera = useCallback(async (id, data) => {
    const row = await carrerasRepo.update(id, data)
    setCarreras((prev) => prev.map((c) => (c.id === id ? row : c)))
    return row
  }, [])

  const removeCarrera = useCallback(async (id) => {
    await carrerasRepo.remove(id)
    setCarreras((prev) => prev.filter((c) => c.id !== id))
  }, [])

  return (
    <DataContext.Provider
      value={{
        riders,
        carreras,
        loading,
        error,
        refresh,
        addRider,
        updateRider,
        removeRider,
        addCarrera,
        updateCarrera,
        removeCarrera,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
