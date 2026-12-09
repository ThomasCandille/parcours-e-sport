import { Lock } from 'lucide-react'
import { Badge, Card, Page, Section } from '../../components/ui'
import { PLANS } from '../../config/plans'
import { useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { MyBookings, useVisitQuota } from './Booking'

/** Carte du quota de RDV inclus selon la formule. */
export function IncludedVisitsCard() {
  const { tier } = useStore()
  const q = useVisitQuota()

  if (q.total === 0)
    return (
      <Card className="card-locked" onClick={() => navigate('/profil')}>
        <strong>RDV de prévention inclus</strong>
        <p className="muted">Avec {PLANS.pro.label} ({PLANS.pro.price}) : 1 RDV en visio au choix. Avec {PLANS.elite.label} ({PLANS.elite.price}) : kiné, psy et diététicien chaque trimestre.</p>
        <Badge tone="warning"><Lock /> Voir les formules</Badge>
      </Card>
    )

  return (
    <Card className="highlight">
      <div className="row-between">
        <strong>Mes RDV inclus · {PLANS[tier].label}</strong>
        <Badge tone={q.available.length ? 'success' : 'neutral'}>{q.total - q.used} / {q.total} dispo</Badge>
      </div>
      <p className="muted small">20 min en visio avec un spécialiste sensibilisé au gaming, {q.period}.</p>
      {q.available.length > 0 ? (
        <>
          <p>Disponible : {q.available.join(', ')}</p>
          <button className="btn btn-small" onClick={() => navigate('/rdv/praticiens?inclus=1')}>Réserver mon RDV inclus</button>
        </>
      ) : (
        <p>{tier === 'pro' ? 'Tu as utilisé ton RDV inclus. Passe en Élite pour 3 RDV par trimestre.' : 'Tous tes RDV du trimestre sont réservés.'}</p>
      )}
    </Card>
  )
}

export function RdvScreen() {
  return (
    <Page title="Praticiens" subtitle="Tes rendez-vous, la prévention incluse et l’annuaire">
      <IncludedVisitsCard />
      <Card onClick={() => navigate('/rdv/praticiens')}>
        <strong>Annuaire des praticiens</strong>
        <p className="muted">Kiné, ostéo, psy, diététicien, ophtalmo. Consultations payées directement au praticien.</p>
        <Badge tone="primary">Rechercher →</Badge>
      </Card>
      <Section title="Mes rendez-vous"><MyBookings /></Section>
    </Page>
  )
}
