import { useRef, useState } from 'react'
import { NAV } from '../components/Layout'
import { PlanSummary } from '../components/PlanSummary'
import { Badge, Card, ConfirmDialog, Page, Section } from '../components/ui'
import { PLANS, TEAM_LICENSE, TIER_ORDER, type Tier } from '../config/plans'
import { useStore } from '../store/AppStore'
import { navigate } from '../store/router'
import { ROLE_LABELS, type AppState, type Role } from '../store/types'

function TeamPackCard({ active }: { active: boolean }) {
  return (
    <Card title={TEAM_LICENSE.label} className={active ? 'plan active' : 'plan'}>
      <p className="muted">{TEAM_LICENSE.price}</p>
      <ul className="bullets">{TEAM_LICENSE.items.map((i) => <li key={i}>{i}</li>)}</ul>
      {active && <Badge tone="success">Actif (démo)</Badge>}
    </Card>
  )
}

/** Outils du prototype : changer de rôle, sauvegarder, restaurer ou effacer les données. */
function DemoTools() {
  const store = useStore()
  const { role, setRole, reset, importState } = store
  const file = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')

  const exportData = () => {
    const { role, tier, userName, bookings, results, sleepLogs, hydration, checkups } = store
    const blob = new Blob([JSON.stringify({ role, tier, userName, bookings, results, sleepLogs, hydration, checkups }, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `clutch-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importData = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as Partial<AppState>
      // fichier venu de l'extérieur : on vérifie la forme avant d'écraser les données
      const lists = ['bookings', 'results', 'sleepLogs', 'checkups'] as const
      if (typeof data !== 'object' || !data || lists.some((k) => data[k] !== undefined && !Array.isArray(data[k]))) throw new Error()
      if (!window.confirm('Remplacer toutes tes données par celles de ce fichier ?')) return
      importState(data as AppState)
      setMsg('Données restaurées.')
    } catch {
      setMsg('Ce fichier n’est pas une sauvegarde CLUTCH valide.')
    }
  }

  return (
    <Section title="Démo">
      <Card>
        <label>Voir l’app en tant que
          <select className="role-select" value={role} onChange={(e) => { const r = e.target.value as Role; setRole(r); navigate(NAV[r][0].path) }}>
            {(Object.keys(ROLE_LABELS) as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
          </select>
        </label>
        <p className="muted small">Tes données restent sur ce téléphone. Sauvegarde-les pour les retrouver sur un autre appareil.</p>
        <div className="chips">
          <button className="btn btn-ghost btn-small" onClick={exportData}>Sauvegarder mes données</button>
          <button className="btn btn-ghost btn-small" onClick={() => file.current?.click()}>Restaurer</button>
        </div>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) importData(f); e.target.value = '' }} />
        {msg && <p className="small" role="status">{msg}</p>}
      </Card>
      <button className="btn btn-ghost btn-block" onClick={() => { if (window.confirm('Effacer toutes les données de démo ?')) reset() }}>Réinitialiser les données</button>
    </Section>
  )
}

export function Profile() {
  const { role, tier, setTier, userName, setUserName } = useStore()
  const next = TIER_ORDER[TIER_ORDER.indexOf(tier) + 1]
  const [pending, setPending] = useState<Tier | null>(null)
  const upgrade = pending !== null && TIER_ORDER.indexOf(pending) > TIER_ORDER.indexOf(tier)

  if (role === 'manager')
    return (
      <Page title="Pack équipe" subtitle={ROLE_LABELS[role]}>
        <TeamPackCard active />
        <DemoTools />
      </Page>
    )

  return (
    <Page title="Profil" subtitle="Ton compte et ta formule">
      <Card>
        <label>Pseudo<input value={userName} onChange={(e) => setUserName(e.target.value)} /></label>
      </Card>
      <PlanSummary onUpgrade={next ? () => setPending(next) : undefined} />

      <ConfirmDialog
        open={pending !== null}
        title={pending ? `Passer en ${PLANS[pending].label} ?` : ''}
        confirmLabel={upgrade ? 'Confirmer' : 'Changer de formule'}
        onCancel={() => setPending(null)}
        onConfirm={() => { if (pending) setTier(pending); setPending(null) }}
      >
        {pending && (
          <>
            <p><strong>{PLANS[pending].price}</strong> à la place de {PLANS[tier].price} ({PLANS[tier].label}).</p>
            {upgrade ? (
              <ul className="bullets">{PLANS[pending].items.map((i) => <li key={i}>{i}</li>)}</ul>
            ) : (
              <p className="warning">Tu perdras l’accès aux contenus de la formule {PLANS[tier].label}.</p>
            )}
            <p className="muted small">Prototype : aucun paiement n’est effectué.</p>
          </>
        )}
      </ConfirmDialog>

      <Section title="Comparer les formules">
        <div className="grid">
          {TIER_ORDER.map((t) => (
            <Card key={t} className={tier === t ? `plan active tier-${t}` : 'plan'} onClick={() => tier !== t && setPending(t)}>
              <div className="row-between">
                <h3 className="card-title">{PLANS[t].label}</h3>
                {tier === t ? <Badge tone="success">Ta formule</Badge> : <span className="plan-price">{PLANS[t].price}</span>}
              </div>
              <p className="muted">{PLANS[t].pitch}</p>
              <ul className="bullets">{PLANS[t].items.map((i) => <li key={i}>{i}</li>)}</ul>
              {tier !== t && <span className="link">Choisir {PLANS[t].label}</span>}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Tu joues en équipe ?">
        <TeamPackCard active={false} />
        <p className="muted small">Le pack est souscrit par le coach : chaque joueur reçoit le programme complet.</p>
      </Section>

      <DemoTools />
    </Page>
  )
}
