export const NAMOZLAR = [
  { id: 'bomdod', nom: 'Bomdod', emoji: '🌅', color: '#f97316', farz: 2, sunnat: 2 },
  { id: 'peshin', nom: 'Peshin', emoji: '☀️',  color: '#eab308', farz: 4, sunnat: 4 },
  { id: 'asr',    nom: 'Asr',    emoji: '🌤️', color: '#3b82f6', farz: 4, sunnat: 0 },
  { id: 'shom',   nom: 'Shom',   emoji: '🌇', color: '#8b5cf6', farz: 3, sunnat: 2 },
  { id: 'xufton', nom: 'Xufton', emoji: '🌙', color: '#6366f1', farz: 4, sunnat: 2 },
]
export const JUMA = { id: 'juma', nom: 'Juma', emoji: '🕌', color: '#10b981', farz: 2, sunnat: 4 }

export function compute({ tab, gender, jumaHam, inputs }) {
  let kun = 0, label = ''

  if (tab === 'yosh') {
    const h = +inputs.hozir || 0, b = +inputs.boshlagan || 0
    if (!h || !b || b >= h) return null
    kun = Math.round((h - b) * 365.25)
    label = `${h - b} yil (${b}→${h} yosh)`
  } else if (tab === 'davr') {
    const y = +inputs.yil || 0, o = +inputs.oy || 0, k = +inputs.kun || 0
    kun = y * 365 + o * 30 + k
    if (!kun) return null
    const p = []
    if (y) p.push(`${y} yil`)
    if (o) p.push(`${o} oy`)
    if (k) p.push(`${k} kun`)
    label = p.join(' ')
  } else if (tab === 'sana') {
    if (!inputs.start || !inputs.end) return null
    const ms = new Date(inputs.end) - new Date(inputs.start)
    if (ms <= 0) return null
    kun = Math.round(ms / 86400000)
    label = `${inputs.start} → ${inputs.end}`
  }

  const jkun = (gender === 'e' && jumaHam) ? Math.floor(kun / 7) : 0
  const jami = kun * 5 + jkun

  // Per namoz
  const breakdown = NAMOZLAR.map(n => ({ ...n, count: kun }))
  if (jkun > 0) breakdown.push({ ...JUMA, count: jkun })

  // Total rakatlar
  const totalFarz   = NAMOZLAR.reduce((s, n) => s + n.farz * kun, 0) + (jkun > 0 ? JUMA.farz * jkun : 0)
  const totalSunnat = NAMOZLAR.reduce((s, n) => s + n.sunnat * kun, 0) + (jkun > 0 ? JUMA.sunnat * jkun : 0)

  return { kun, label, jami, jkun, gender, tab, breakdown, totalFarz, totalSunnat }
}
