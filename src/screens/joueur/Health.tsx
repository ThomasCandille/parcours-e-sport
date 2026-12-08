import { useState } from 'react'
import { Badge, Card, Empty, Locked, Page, Section, Tabs } from '../../components/ui'
import { POSTURE_TIPS, SLEEP_TIPS, type Guide } from '../../data/content'
import { useStore, todayKey } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { MyBookings } from './Booking'
import { sleepHours } from './sleep'

type Tab = 'sommeil' | 'corps' | 'consultations'

export function GuideList({ guides }: { guides: Guide[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="grid">
      {guides.map((g) => (
        <Card key={g.id} onClick={() => setOpen(open === g.id ? null : g.id)}>
          <h3 className="card-title">{g.title}</h3>
          <p className="muted">{g.summary}</p>
          {open === g.id && (
            <ul className="bullets">
              {g.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          )}
        </Card>
      ))}
    </div>
  )
}

function SleepTab() {
  const { sleepLogs, addSleepLog } = useStore()
  const [bedtime, setBedtime] = useState('23:30')
  const [wake, setWake] = useState('07:30')
  const [quality, setQuality] = useState(3)
  const last7 = [...sleepLogs].sort((a, b) => a.date.localeCompare(b.date)).slice(-7)
  const avg = last7.length ? last7.reduce((s, l) => s + sleepHours(l), 0) / last7.length : 0
  const avgQ = last7.length ? last7.reduce((s, l) => s + l.quality, 0) / last7.length : 0

  return (
    <>
      <Card title="Ma nuit dernière">
        <div className="form-row">
          <label>Coucher<input type="time" value={bedtime} onChange={(e) => setBedtime(e.target.value)} /></label>
          <label>Lever<input type="time" value={wake} onChange={(e) => setWake(e.target.value)} /></label>
        </div>
        <label>Qualité
          <div className="rating">
            {[1, 2, 3, 4, 5].map((q) => (
              <button key={q} className={q <= quality ? 'star on' : 'star'} onClick={() => setQuality(q)} aria-label={`${q} sur 5`}>★</button>
            ))}
          </div>
        </label>
        <button className="btn" onClick={() => addSleepLog({ date: todayKey(), bedtime, wake, quality })}>Enregistrer</button>
      </Card>

      <Section title="7 derniers jours">
        {last7.length === 0 ? <Empty>Note ta première nuit pour voir ton suivi.</Empty> : (
          <>
            <div className="stat-row">
              <div className="stat"><span className="stat-value">{avg.toFixed(1)} h</span><span className="muted">Moyenne</span></div>
              <div className="stat"><span className="stat-value">{avgQ.toFixed(1)} / 5</span><span className="muted">Qualité</span></div>
            </div>
            <div className="bars">
              {last7.map((l) => <div key={l.date} className="bar" style={{ height: `${Math.min(100, (sleepHours(l) / 10) * 100)}%` }} title={`${l.date} : ${sleepHours(l).toFixed(1)} h`} />)}
            </div>
            {avg < 7 && <p className="warning">⚠ Moins de 7 h en moyenne : risque de baisse de concentration et de réflexes.</p>}
          </>
        )}
      </Section>

      <Section title="Analyse avancée">
        <Locked feature="sleep.analysis">
          <Card>
            <p>Régularité : <strong>{last7.length >= 3 ? 'correcte' : 'données insuffisantes'}</strong></p>
            <p className="muted">Corrélation sommeil / temps de réaction, heure de coucher idéale et alertes de fatigue avant les compétitions.</p>
          </Card>
        </Locked>
      </Section>

      <Section title="Conseils sommeil"><GuideList guides={SLEEP_TIPS} /></Section>
    </>
  )
}

export function Health({ sub }: { sub?: string }) {
  const [tab, setTab] = useState<Tab>(sub === 'rdv' ? 'consultations' : 'sommeil')
  return (
    <Page title="Santé & sommeil" subtitle="Prévenir plutôt que guérir.">
      <Tabs<Tab> value={tab} onChange={setTab} options={[{ id: 'sommeil', label: 'Sommeil' }, { id: 'corps', label: 'Corps' }, { id: 'consultations', label: 'Consultations' }]} />
      {tab === 'sommeil' && <SleepTab />}
      {tab === 'corps' && (
        <>
          <Section title="Prévention des TMS"><GuideList guides={POSTURE_TIPS} /></Section>
          <Card className="highlight" onClick={() => navigate('/sante/praticiens?s=Kinésithérapeute')}>
            <strong>Une douleur au poignet ou au dos ?</strong>
            <p className="muted">Consulte un kiné ou un ostéo spécialisé e-sport.</p>
            <Badge tone="primary">Trouver un praticien →</Badge>
          </Card>
        </>
      )}
      {tab === 'consultations' && (
        <>
          <button className="btn btn-block" onClick={() => navigate('/sante/praticiens')}>+ Prendre rendez-vous</button>
          <Section title="Mes rendez-vous"><MyBookings /></Section>
        </>
      )}
    </Page>
  )
}
