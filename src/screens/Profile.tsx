import { useState } from 'react'
import { PlanSummary } from '../components/PlanSummary'
import { Badge, Card, ConfirmDialog, Page, Section } from '../components/ui'
import { PLANS, TEAM_LICENSE, TIER_ORDER, type Tier } from '../config/plans'
import { useStore } from '../store/AppStore'
import { ROLE_LABELS } from '../store/types'

function TeamPackCard({ active }: { active: boolean }) {
  return (
    <Card title={TEAM_LICENSE.label} className={active ? 'plan active' : 'plan'}>
      <p className="muted">{TEAM_LICENSE.price}</p>
      <ul className="bullets">{TEAM_LICENSE.items.map((i) => <li key={i}>{i}</li>)}</ul>
      {active && <Badge tone="success">Actif (démo)</Badge>}
    </Card>
  )
}

export function Profile() {
  const { role, tier, setTier, userName, setUserName, reset } = useStore()
  const next = TIER_ORDER[TIER_ORDER.indexOf(tier) + 1]
  const [pending, setPending] = useState<Tier | null>(null)
  const upgrade = pending !== null && TIER_ORDER.indexOf(pending) > TIER_ORDER.indexOf(tier)

  if (role === 'manager')
    return (
      <Page title="Pack équipe" subtitle={ROLE_LABELS[role]}>
        <TeamPackCard active />
        <button className="btn btn-ghost btn-block" onClick={() => { if (window.confirm('Effacer toutes les données de démo ?')) reset() }}>Réinitialiser les données</button>
      </Page>
    )

  return (
    <Page title="Profil" subtitle="Ta formule. Prototype : change-la pour simuler ce qui est débloqué.">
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
              {tier !== t && <span className="link">Choisir {PLANS[t].label} →</span>}
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Tu joues en équipe ?">
        <TeamPackCard active={false} />
        <p className="muted small">Le pack est souscrit par le coach : chaque joueur reçoit le programme complet.</p>
      </Section>

      <Section title="Profil">
        <Card>
          <label>Pseudo<input value={userName} onChange={(e) => setUserName(e.target.value)} /></label>
        </Card>
      </Section>

      <button className="btn btn-ghost btn-block" onClick={() => { if (window.confirm('Effacer toutes les données de démo ?')) reset() }}>Réinitialiser les données</button>
    </Page>
  )
}
