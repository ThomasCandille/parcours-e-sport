import { Badge, Card, Page, Section } from '../components/ui'
import { FEATURES, PLANS, PRACTITIONER_PLAN, TEAM_LICENSE, TIER_ORDER, type FeatureId } from '../config/plans'
import { useStore } from '../store/AppStore'
import { ROLE_LABELS } from '../store/types'

function OfferCard({ label, price, items }: { label: string; price: string; items: string[] }) {
  return (
    <Card title={label}>
      <p className="muted">{price}</p>
      <ul className="bullets">{items.map((i) => <li key={i}>{i}</li>)}</ul>
      <Badge tone="primary">Offre active (démo)</Badge>
    </Card>
  )
}

export function Profile() {
  const { role, tier, setTier, userName, setUserName, reset } = useStore()

  return (
    <Page title="Profil" subtitle={ROLE_LABELS[role]}>
      <Card>
        <label>Pseudo<input value={userName} onChange={(e) => setUserName(e.target.value)} /></label>
      </Card>

      {role === 'joueur' && (
        <Section title="Abonnement">
          <p className="muted small">Prototype : choisis une offre pour simuler le contenu débloqué.</p>
          <div className="grid">
            {TIER_ORDER.map((t) => {
              const included = (Object.keys(FEATURES) as FeatureId[]).filter((f) => FEATURES[f].tier === t)
              return (
                <Card key={t} className={tier === t ? 'plan active' : 'plan'} onClick={() => setTier(t)}>
                  <div className="row-between">
                    <h3 className="card-title">{PLANS[t].label}</h3>
                    {tier === t ? <Badge tone="success">Actuel</Badge> : <span className="muted">{PLANS[t].price}</span>}
                  </div>
                  <p className="muted">{PLANS[t].pitch}</p>
                  {included.length > 0 && <ul className="bullets">{included.map((f) => <li key={f}>{FEATURES[f].label}</li>)}</ul>}
                </Card>
              )
            })}
          </div>
        </Section>
      )}
      {role === 'pro' && <Section title="Mon abonnement"><OfferCard {...PRACTITIONER_PLAN} /></Section>}
      {role === 'manager' && <Section title="Ma licence"><OfferCard {...TEAM_LICENSE} /></Section>}

      <button className="btn btn-ghost btn-block" onClick={() => { if (window.confirm('Effacer toutes les données de démo ?')) reset() }}>Réinitialiser les données</button>
    </Page>
  )
}
