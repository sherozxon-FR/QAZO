import s from './UI.module.css'

export function Card({ children, className = '', glow = false, delay = 0 }) {
  return (
    <div
      className={`${s.card} ${glow ? s.glow : ''} ${className} au`}
      style={{ animationDelay: `${delay}s` }}
    >{children}</div>
  )
}

export function SLabel({ children }) {
  return <div className={s.slabel}>{children}</div>
}

export function PrimaryBtn({ children, onClick, loading, disabled, full, small, danger }) {
  return (
    <button
      className={`${s.primary} ${full ? s.full : ''} ${small ? s.small : ''} ${danger ? s.danger : ''}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? <span className={s.spin} /> : children}
    </button>
  )
}

export function GhostBtn({ children, onClick, active, full, small }) {
  return (
    <button
      className={`${s.ghost} ${active ? s.gActive : ''} ${full ? s.full : ''} ${small ? s.small : ''}`}
      onClick={onClick}
    >{children}</button>
  )
}

export function Badge({ children, variant = 'default' }) {
  return <span className={`${s.badge} ${s['b_' + variant]}`}>{children}</span>
}

export function Alert({ children, variant = 'info' }) {
  return <div className={`${s.alert} ${s['a_' + variant]}`}>{children}</div>
}

export function Spinner({ size = 24 }) {
  return <span className={s.spin} style={{ width: size, height: size }} />
}

export function Divider({ label }) {
  return (
    <div className={s.divider}>
      {label && <span>{label}</span>}
    </div>
  )
}

export function Tag({ children, color }) {
  return (
    <span className={s.tag} style={{ '--tc': color }}>
      {children}
    </span>
  )
}
