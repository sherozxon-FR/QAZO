import { useState } from 'react'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout'
import HisobPage from './pages/HisobPage'
import TarixPage from './pages/TarixPage'
import ProfilPage from './pages/ProfilPage'

function AppInner() {
  const [page, setPage] = useState('hisob')
  return (
    <Layout page={page} onPage={setPage}>
      {page === 'hisob'  && <HisobPage />}
      {page === 'tarix'  && <TarixPage />}
      {page === 'profil' && <ProfilPage />}
    </Layout>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </ThemeProvider>
  )
}
