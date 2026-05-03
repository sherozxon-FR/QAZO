import { useState } from 'react'
import { Calculator, Calendar, Clock, Users, CheckCircle2, ChevronRight, RotateCcw, Save } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { sb } from '../lib/supabase'
import { compute, NAMOZLAR, JUMA } from '../hooks/useHisob'
import { Card, SLabel, PrimaryBtn, GhostBtn, Alert, Badge, Tag } from '../components/UI'
import AuthModal from '../components/AuthModal'
import s from './HisobPage.module.css'

const TABS = [
  { id: 'davr',  label: 'Davr',      Icon: Clock,      desc: 'Yil / Oy / Kun' },
  { id: 'yosh',  label: 'Yosh',       Icon: Users,      desc: 'Yosh farqi' },
  { id: 'sana',  label: 'Sana',       Icon: Calendar,   desc: 'Aniq sana' },
]

export default function HisobPage() {
  const { user } = useAuth()
  const [gender, setGender] = useState('e')
  const [tab, setTab]       = useState('davr')
  const [juma, setJuma]     = useState(false)
  const [inputs, setInputs] = useState({ hozir:'', boshlagan:'', yil:'', oy:'', kun:'', start:'', end: new Date().toISOString().split('T')[0] })
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved]   = useState(false)
  const [authModal, setAuthModal] = useState(false)

  const set = (k, v) => setInputs(p => ({ ...p, [k]: v }))

  function handleCalc() {
    const r = compute({ tab, gender, jumaHam: juma, inputs })
    if (!r) { alert("Ma'lumotlarni to'g'ri kiriting!"); return }
    setResult(r); setSaved(false)
    if (user) save(r)
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
  }

  async function save(r) {
    if (!user) return
    setSaving(true)
    await sb.from('qazo_hisob').insert({
      user_id: user.id, email: user.email,
      kun: r.kun, jami: r.jami, jkun: r.jkun || 0,
      gender: r.gender, tab_turi: r.tab, label: r.label,
    })
    setSaving(false); setSaved(true)
  }

  if (result) return <ResultView result={result} user={user} saving={saving} saved={saved} onSave={() => save(result)} onAuth={() => setAuthModal(true)} onReset={() => setResult(null)} authModal={authModal} setAuthModal={setAuthModal} />

  return (
    <div className={s.wrap}>
      {/* Hero */}
      <div className={s.hero}>
        <div className={s.heroIco}>☪️</div>
        <h1 className={s.heroTitle}>Qazo Namozlari</h1>
        <p className={s.heroSub}>O'tkazib yuborilgan namozlarni hisoblang</p>
      </div>

      <Card glow>
        <SLabel><Calculator size={14} /> Hisoblash</SLabel>

        {/* Gender */}
        <div className={s.genderRow}>
          <button className={`${s.gBtn} ${gender==='e'?s.gOn:''}`} onClick={() => setGender('e')}>
            <span>👨</span><span>Erkak</span>
          </button>
          <button className={`${s.gBtn} ${gender==='a'?s.gOn:''}`} onClick={() => setGender('a')}>
            <span>👩</span><span>Ayol</span>
          </button>
        </div>

        {/* Input type tabs */}
        <div className={s.tabRow}>
          {TABS.map(({ id, label, Icon, desc }) => (
            <button key={id} className={`${s.tabBtn} ${tab===id?s.tabOn:''}`} onClick={() => setTab(id)}>
              <Icon size={15} />
              <div>
                <div className={s.tabLabel}>{label}</div>
                <div className={s.tabDesc}>{desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Davr */}
        {tab === 'davr' && (
          <div className={s.pane}>
            <div className={s.yokGrid}>
              {[['yil','Yil','120'],['oy','Oy','11'],['kun','Kun','30']].map(([k,l,m]) => (
                <div key={k} className={s.yokItem}>
                  <input type="number" placeholder="0" min="0" max={m}
                    value={inputs[k]} onChange={e => set(k, e.target.value)} />
                  <div className={s.yokLbl}>{l}</div>
                </div>
              ))}
            </div>
            <p className={s.hint}>💡 Masalan: <b>3 yil 2 oy 15 kun</b> — faqat keraklilarini to'ldiring</p>
          </div>
        )}

        {/* Yosh */}
        {tab === 'yosh' && (
          <div className={s.pane}>
            <div className={s.r2}>
              <div className={s.fg}>
                <label>Hozirgi yoshingiz</label>
                <input type="number" placeholder="25" min="7" max="120"
                  value={inputs.hozir} onChange={e => set('hozir', e.target.value)} />
              </div>
              <div className={s.fg}>
                <label>Namoz boshlagan yosh</label>
                <input type="number" placeholder="20" min="7" max="120"
                  value={inputs.boshlagan} onChange={e => set('boshlagan', e.target.value)} />
              </div>
            </div>
            <p className={s.hint}>💡 Balog'at yoshi: o'g'il — <b>15</b>, qiz — <b>9 yosh</b></p>
          </div>
        )}

        {/* Sana */}
        {tab === 'sana' && (
          <div className={s.pane}>
            <div className={s.r2}>
              <div className={s.fg}>
                <label>Boshlanish sanasi</label>
                <input type="date" value={inputs.start} onChange={e => set('start', e.target.value)} />
              </div>
              <div className={s.fg}>
                <label>Tugash sanasi</label>
                <input type="date" value={inputs.end} onChange={e => set('end', e.target.value)} />
              </div>
            </div>
            <p className={s.hint}>💡 Namoz o'qimagan davrning boshlanish va tugash sanasini kiriting</p>
          </div>
        )}

        {/* Juma toggle */}
        <label className={`${s.jumaRow} ${gender==='a'?s.dimmed:''}`}>
          <input type="checkbox" checked={juma && gender==='e'}
            onChange={e => setJuma(e.target.checked)} disabled={gender==='a'} />
          <span className={`${s.toggle} ${juma&&gender==='e'?s.toggleOn:''}`}>
            <span className={s.toggleDot} />
          </span>
          <div>
            <div className={s.jumaTitle}>🕌 Juma namozlarini ham hisoblash</div>
            <div className={s.jumaSub}>Faqat erkaklar uchun, Peshin o'rniga</div>
          </div>
        </label>

        <div style={{marginTop:24}}>
          <PrimaryBtn full onClick={handleCalc}>
            <Calculator size={17} /> Hisoblash
          </PrimaryBtn>
        </div>

        <Alert variant="muted">
          <span>ℹ️</span>
          <span>Hisob taxminiy. Ayollar uchun hayz va nifos kunlari kiritilmagan. Aniq ma'lumot uchun olim yoki imomga murojaat qiling.</span>
        </Alert>
      </Card>
    </div>
  )
}

function ResultView({ result, user, saving, saved, onSave, onAuth, onReset, authModal, setAuthModal }) {
  const percent = (n, total) => total > 0 ? Math.round((n / total) * 100) : 0

  return (
    <div className={s.wrap}>
      <div className={`${s.resHero} au`}>
        <CheckCircle2 size={40} color="var(--green)" />
        <h2 className={s.resTitle}>Hisob-kitob tayyor</h2>
        <p className={s.resSub}>{result.label}</p>
      </div>

      {/* Save status */}
      {saving && <Alert variant="muted"><span>💾 Saqlanmoqda...</span></Alert>}
      {saved  && <Alert variant="success"><CheckCircle2 size={14}/> <span>Natija muvaffaqiyatli saqlandi!</span></Alert>}
      {!user && !saved && (
        <Alert variant="info">
          <Save size={14} />
          <span>Saqlash uchun <b style={{cursor:'pointer', textDecoration:'underline'}} onClick={onAuth}>kiring</b></span>
        </Alert>
      )}

      {/* Total card */}
      <Card glow className={s.totalCard}>
        <div className={s.totalInner}>
          <div>
            <div className={s.totalLabel}>Jami qazo namozlar</div>
            <div className={s.totalNum}>{result.jami.toLocaleString()}</div>
            <div className={s.totalSub}>{result.kun.toLocaleString()} kun davr</div>
          </div>
          <div className={s.totalCircle}>
            <div className={s.totalCircleNum}>{result.kun.toLocaleString()}</div>
            <div className={s.totalCircleLbl}>kun</div>
          </div>
        </div>

        <div className={s.statsRow}>
          <div className={s.statItem}>
            <div className={s.statNum}>{result.totalFarz.toLocaleString()}</div>
            <div className={s.statLbl}>Farz rakat</div>
          </div>
          <div className={s.statDivider} />
          <div className={s.statItem}>
            <div className={s.statNum}>{result.totalSunnat.toLocaleString()}</div>
            <div className={s.statLbl}>Sunnat rakat</div>
          </div>
          <div className={s.statDivider} />
          <div className={s.statItem}>
            <div className={s.statNum}>{(result.totalFarz + result.totalSunnat).toLocaleString()}</div>
            <div className={s.statLbl}>Jami rakat</div>
          </div>
        </div>
      </Card>

      {/* Namoz breakdown */}
      <Card>
        <SLabel>Har bir namoz</SLabel>
        <div className={s.namozList}>
          {result.breakdown.map((m, i) => (
            <div key={m.id} className={`${s.namozRow} au`} style={{ animationDelay: `${i * .06}s` }}>
              <div className={s.namozLeft}>
                <span className={s.namozEmoji}>{m.emoji}</span>
                <div>
                  <div className={s.namozName}>{m.nom}</div>
                  <div className={s.namozMeta}>{m.farz} farz{m.sunnat ? ` + ${m.sunnat} sunnat` : ''}</div>
                </div>
              </div>
              <div className={s.namozRight}>
                <div className={s.namozCount}>{m.count.toLocaleString()}</div>
                <div className={s.namozBar}>
                  <div className={s.namozBarFill} style={{ width: `${percent(m.count, result.jami) * 5}%`, background: m.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Plan */}
      <Card>
        <SLabel><Clock size={13} /> Qazo o'qish rejasi</SLabel>
        <div className={s.planGrid}>
          {[{l:'1 yilda',d:365},{l:'2 yilda',d:730},{l:'5 yilda',d:1825},{l:'10 yilda',d:3650}].map(p => {
            const n = Math.ceil(result.jami / p.d)
            return (
              <div key={p.l} className={s.planCard}>
                <div className={s.planPeriod}>{p.l}</div>
                <div className={s.planNum}>{n}</div>
                <div className={s.planLbl}>vaqt / kun</div>
                <div className={s.planExtra}>+{Math.ceil(n / 5)} set</div>
              </div>
            )
          })}
        </div>
      </Card>

      <GhostBtn full onClick={onReset}>
        <RotateCcw size={15} /> Qaytib hisoblash
      </GhostBtn>

      {authModal && <AuthModal onClose={() => { setAuthModal(false); if(user) onSave() }} />}
    </div>
  )
}
