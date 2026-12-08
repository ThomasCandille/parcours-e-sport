import { PLANS, TIER_ORDER } from '../config/plans'
import { GAMES } from '../games/registry'
import { useVisitQuota } from '../screens/joueur/Booking'
import { useStore } from '../store/AppStore'
import { navigate } from '../store/router'
import { Badge } from './ui'

/** Carte « Ma formule » : formule active, ce qu'elle débloque et ce qu'il en reste. */
export function PlanSummary({ compact = false, onUpgrade }: { compact?: boolean; onUpgrade?: () => void }) {
  const { tier, hasFeature, checkups } = useStore()
  const plan = PLANS[tier]
  const quota = useVisitQuota()
  const unlocked = GAMES.filter((g) => !g.feature || hasFeature(g.feature)).length
  const next = TIER_ORDER[TIER_ORDER.indexOf(tier) + 1]
  const lastCheckup = checkups.at(-1)

  return (
    <div className={`plan-hero tier-${tier}`}>
      <div className="row-between">
        <div>
          <span className="plan-hero-kicker">Ma formule</span>
          <h2 className="plan-hero-title">{plan.label}</h2>
        </div>
        <span className="plan-hero-price">{plan.price}</span>
      </div>
      {!compact && <p>{plan.pitch}</p>}
      <div className="plan-usage">
        <div><strong>{unlocked}/{GAMES.length}</strong><span>exercices</span></div>
        <div><strong>{quota.total ? `${quota.total - quota.used}/${quota.total}` : '–'}</strong><span>RDV inclus</span></div>
        <div><strong>{hasFeature('checkup.monthly') ? 'Mensuel' : lastCheckup ? 'Fait' : 'À faire'}</strong><span>bilan</span></div>
      </div>
      {!compact && <ul className="plan-items">{plan.items.map((i) => <li key={i}>✓ {i}</li>)}</ul>}
      {next ? (
        <button className="plan-hero-cta" onClick={onUpgrade ?? (() => navigate('/profil'))}>
          Passer en {PLANS[next].label} · {PLANS[next].price} →
        </button>
      ) : (
        compact && <Badge tone="success">Formule la plus complète</Badge>
      )}
    </div>
  )
}
