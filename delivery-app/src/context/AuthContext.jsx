import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

const PASSCODE = import.meta.env.VITE_APP_PASSCODE || 'delivery2025'
const SESSION_KEY = 'dc_session'

export function AuthProvider({ children }) {
  const [authed, setAuthed] = useState(
    () => localStorage.getItem(SESSION_KEY) === '1'
  )

  const login = useCallback((code) => {
    if (String(code).trim() === PASSCODE) {
      localStorage.setItem(SESSION_KEY, '1')
      setAuthed(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setAuthed(false)
  }, [])

  return (
    <AuthContext.Provider value={{ authed, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
