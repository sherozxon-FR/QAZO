import { createContext, useContext, useEffect, useState } from 'react'
import { sb } from '../lib/supabase'
const Ctx = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    sb.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    const { data: { subscription } } = sb.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null))
    return () => subscription.unsubscribe()
  }, [])
  return <Ctx.Provider value={{ user, loading }}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
