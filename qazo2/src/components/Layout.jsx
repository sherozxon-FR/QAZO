import { useState } from 'react'
import { Calculator, History, User, Moon, Sun, LogIn, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { sb } from '../lib/supabase'
import AuthModal from './AuthModal'
import s from './Layout.module.css'

const NAV = [
  { id: 'hisob',  label: 'Hisoblash', Icon: Calculator },
  { id: 'tarix',  label: 'Tarixim',   Icon: History },
  { id: 'profil', label: 'Profil',     Icon: User },
]

export default function Layout({ page, onPage, children }) {
  const { user } = useAuth()
  const { theme, toggle } = useTheme()
  const [modal, setModal] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  function navClick(id) {
    if ((id === 'tarix' || id === 'profil') && !user) { setModal(true); return }
    onPage(id)
    setMobileMenu(false)
  }

  return (
    <div className={s.root}>
      {/* ── Sidebar (desktop) ── */}
      <aside className={s.sidebar}>
        <div className={s.sLogo}>
          <span className={s.sLogoIco}>☪️</span>
          <div>
            <div className={s.sLogoTitle}>Qazo Namoz</div>
            <div className={s.sLogoSub}>Hisoblagich</div>
          </div>
        </div>

        <nav className={s.sNav}>
          {NAV.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`${s.sNavBtn} ${page === id ? s.sNavOn : ''}`}
              onClick={() => navClick(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {page === id && <span className={s.sNavDot} />}
            </button>
          ))}
        </nav>

        <div className={s.sSpacer} />

        <div className={s.sBottom}>
          {user ? (
            <div className={s.sUser}>
              <div className={s.sUserAvatar}>{user.email[0].toUpperCase()}</div>
              <div className={s.sUserInfo}>
                <div className={s.sUserEmail}>{user.email}</div>
                <button className={s.sLogout} onClick={() => sb.auth.signOut()}>
                  <LogOut size={12} /> Chiqish
                </button>
              </div>
            </div>
          ) : (
            <button className={s.sLoginBtn} onClick={() => setModal(true)}>
              <LogIn size={16} /> Kirish
            </button>
          )}
          <button className={s.sTheme} onClick={toggle} title="Tema o'zgartirish">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </aside>

      {/* ── Mobile header ── */}
      <header className={s.mHeader}>
        <div className={s.mLogo}>☪️ <span>Qazo Namoz</span></div>
        <div className={s.mHeaderRight}>
          <button className={s.mIconBtn} onClick={toggle}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user ? (
            <div className={s.mAvatar}>{user.email[0].toUpperCase()}</div>
          ) : (
            <button className={s.mLoginBtn} onClick={() => setModal(true)}>
              <LogIn size={15} />
            </button>
          )}
        </div>
      </header>

      {/* ── Main content ── */}
      <main className={s.main}>
        <div className={s.content}>{children}</div>
      </main>

      {/* ── Mobile bottom nav ── */}
      <nav className={s.bottomNav}>
        {NAV.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`${s.bnBtn} ${page === id ? s.bnOn : ''}`}
            onClick={() => navClick(id)}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {modal && <AuthModal onClose={() => setModal(false)} />}
    </div>
  )
}
