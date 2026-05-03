import { useState } from 'react'
import { Moon, Sun, X, Mail, Lock, LogIn, UserPlus } from 'lucide-react'
import { sb } from '../lib/supabase'
import { PrimaryBtn, Alert } from './UI'
import s from './AuthModal.module.css'

const ERRS = {
  'Invalid login credentials': 'Email yoki parol noto\'g\'ri',
  'User already registered': 'Bu email allaqachon ro\'yxatdan o\'tgan',
  'Password should be at least 6 characters': 'Parol kamida 6 belgi bo\'lsin',
  'Email not confirmed': 'Emailni tasdiqlang va qayta kiring',
}

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [ok, setOk] = useState('')

  async function submit(e) {
    e.preventDefault()
    if (!email || !pass) { setErr("To'ldiring"); return }
    setLoading(true); setErr(''); setOk('')
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password: pass })
        if (error) throw error
        onClose()
      } else {
        const { error } = await sb.auth.signUp({ email, password: pass })
        if (error) throw error
        setOk('✅ Emailingizni tasdiqlang, keyin kiring!')
      }
    } catch (e) {
      setErr(ERRS[e.message] || e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`${s.modal} as`}>
        <button className={s.close} onClick={onClose}><X size={18} /></button>

        <div className={s.logo}>☪️</div>
        <h2 className={s.title}>
          {mode === 'login' ? 'Xush kelibsiz' : 'Hisob yaratish'}
        </h2>
        <p className={s.sub}>
          {mode === 'login' ? 'Hisobingizga kiring' : 'Ro\'yxatdan o\'ting'}
        </p>

        <div className={s.modeTabs}>
          <button className={`${s.mTab} ${mode==='login'?s.mOn:''}`} onClick={() => { setMode('login'); setErr(''); setOk('') }}>
            <LogIn size={14} /> Kirish
          </button>
          <button className={`${s.mTab} ${mode==='reg'?s.mOn:''}`} onClick={() => { setMode('reg'); setErr(''); setOk('') }}>
            <UserPlus size={14} /> Ro'yxat
          </button>
        </div>

        {err && <Alert variant="error"><span>⚠️ {err}</span></Alert>}
        {ok  && <Alert variant="success"><span>{ok}</span></Alert>}

        <form onSubmit={submit} className={s.form}>
          <div className={s.inputWrap}>
            <Mail size={16} className={s.inputIcon} />
            <input type="email" placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className={s.inputWrap}>
            <Lock size={16} className={s.inputIcon} />
            <input type="password" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)} />
          </div>
          <PrimaryBtn full loading={loading}>
            {mode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
          </PrimaryBtn>
        </form>

        <p className={s.skip} onClick={onClose}>Keyinroq kiraman</p>
      </div>
    </div>
  )
}
