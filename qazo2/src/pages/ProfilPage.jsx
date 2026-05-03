import { useState } from 'react'
import { User, Mail, Calendar, LogOut, Moon, Sun, Shield } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { sb } from '../lib/supabase'
import { Card, SLabel, PrimaryBtn, GhostBtn, Badge } from '../components/UI'
import AuthModal from '../components/AuthModal'
import s from './ProfilPage.module.css'

export default function ProfilPage() {
  const { user } = useAuth()
  const { theme, toggle } = useTheme()
  const [modal, setModal] = useState(false)

  if (!user) return (
    <div className={s.wrap}>
      <Card className={s.lockCard}>
        <User size={40} color="var(--text3)" />
        <h3 className={s.lockTitle}>Profil</h3>
        <p className={s.lockSub}>Profilingizni ko'rish uchun kiring</p>
        <PrimaryBtn onClick={() => setModal(true)}>Kirish / Ro'yxat</PrimaryBtn>
      </Card>
      {modal && <AuthModal onClose={() => setModal(false)} />}
    </div>
  )

  const joined = new Date(user.created_at).toLocaleDateString('uz-UZ', { year:'numeric', month:'long', day:'numeric' })

  return (
    <div className={s.wrap}>
      <Card glow>
        <div className={s.avatarWrap}>
          <div className={s.avatar}>{user.email[0].toUpperCase()}</div>
          <Badge variant="gold">Foydalanuvchi</Badge>
        </div>

        <div className={s.infoList}>
          <div className={s.infoRow}>
            <Mail size={16} color="var(--text3)" />
            <div>
              <div className={s.infoLabel}>Email</div>
              <div className={s.infoVal}>{user.email}</div>
            </div>
          </div>
          <div className={s.infoRow}>
            <Calendar size={16} color="var(--text3)" />
            <div>
              <div className={s.infoLabel}>A'zo bo'lgan</div>
              <div className={s.infoVal}>{joined}</div>
            </div>
          </div>
          <div className={s.infoRow}>
            <Shield size={16} color="var(--text3)" />
            <div>
              <div className={s.infoLabel}>Holat</div>
              <div className={s.infoVal}><Badge variant="green">✓ Tasdiqlangan</Badge></div>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <SLabel>Sozlamalar</SLabel>
        <div className={s.settingRow} onClick={toggle}>
          <div className={s.settingLeft}>
            {theme === 'dark' ? <Moon size={18} color="var(--purple)" /> : <Sun size={18} color="var(--gold)" />}
            <div>
              <div className={s.settingTitle}>Tema</div>
              <div className={s.settingSub}>{theme === 'dark' ? 'Qora rejim' : 'Oq rejim'}</div>
            </div>
          </div>
          <div className={`${s.toggle} ${theme==='light'?s.toggleOn:''}`}>
            <span className={s.toggleDot} />
          </div>
        </div>
      </Card>

      <PrimaryBtn full danger onClick={() => sb.auth.signOut()}>
        <LogOut size={16} /> Chiqish
      </PrimaryBtn>
    </div>
  )
}
