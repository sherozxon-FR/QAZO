import { useEffect, useState } from 'react'
import { Trash2, RefreshCw, History, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { sb } from '../lib/supabase'
import { Card, SLabel, PrimaryBtn, GhostBtn, Spinner, Alert } from '../components/UI'
import AuthModal from '../components/AuthModal'
import s from './TarixPage.module.css'

export default function TarixPage() {
  const { user } = useAuth()
  const [data, setData]     = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]   = useState(false)

  useEffect(() => { user ? fetch() : setLoading(false) }, [user])

  async function fetch() {
    setLoading(true)
    const { data: rows } = await sb
      .from('qazo_hisob').select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50)
    setData(rows || [])
    setLoading(false)
  }

  async function del(id) {
    if (!confirm("O'chirilsinmi?")) return
    await sb.from('qazo_hisob').delete().eq('id', id)
    setData(p => p.filter(r => r.id !== id))
  }

  if (!user) return (
    <div className={s.wrap}>
      <Card className={s.lockCard}>
        <Lock size={40} color="var(--text3)" />
        <h3 className={s.lockTitle}>Kirish kerak</h3>
        <p className={s.lockSub}>Tarixingizni ko'rish uchun hisobingizga kiring</p>
        <PrimaryBtn onClick={() => setModal(true)}>Kirish / Ro'yxat</PrimaryBtn>
      </Card>
      {modal && <AuthModal onClose={() => setModal(false)} />}
    </div>
  )

  const totalJami = data.reduce((s, r) => s + (r.jami || 0), 0)

  return (
    <div className={s.wrap}>
      <div className={s.header}>
        <div>
          <h2 className={s.title}>Mening tarixim</h2>
          <p className={s.sub}>{user.email}</p>
        </div>
        <GhostBtn small onClick={fetch}><RefreshCw size={14} /> Yangilash</GhostBtn>
      </div>

      {/* Stats */}
      {data.length > 0 && (
        <div className={`${s.statsRow} au`}>
          <div className={s.statCard}>
            <div className={s.statNum}>{data.length}</div>
            <div className={s.statLbl}>Hisob-kitob</div>
          </div>
          <div className={s.statCard}>
            <div className={s.statNum}>{totalJami.toLocaleString()}</div>
            <div className={s.statLbl}>Jami namoz</div>
          </div>
          <div className={s.statCard}>
            <div className={s.statNum}>{data.length > 0 ? Math.round(totalJami / data.length).toLocaleString() : 0}</div>
            <div className={s.statLbl}>O'rtacha</div>
          </div>
        </div>
      )}

      <Card>
        <SLabel><History size={13} /> Barcha hisob-kitoblar</SLabel>

        {loading ? (
          <div className={s.center}><Spinner size={32} /></div>
        ) : data.length === 0 ? (
          <div className={s.empty}>
            <div className={s.emIco}>📭</div>
            <div className={s.emText}>Hali hisob-kitob yo'q</div>
            <div className={s.emSub}>Hisoblash sahifasida namozlarni hisoblang</div>
          </div>
        ) : (
          <div className={s.list}>
            {data.map((row, i) => (
              <div key={row.id} className={`${s.row} au`} style={{ animationDelay: `${i * .04}s` }}>
                <div className={s.rowLeft}>
                  <div className={s.rowIco}>{row.gender === 'e' ? '👨' : '👩'}</div>
                  <div>
                    <div className={s.rowLabel}>{row.label || row.tab_turi}</div>
                    <div className={s.rowMeta}>
                      {new Date(row.created_at).toLocaleDateString('uz-UZ', {
                        year: 'numeric', month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
                <div className={s.rowRight}>
                  <div className={s.rowCount}>{(row.jami || 0).toLocaleString()}</div>
                  <div className={s.rowSub}>vaqt namoz</div>
                </div>
                <button className={s.delBtn} onClick={() => del(row.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
