import { Badge, Card, Empty, Page, Section } from '../../components/ui'
import { PRACTITIONERS } from '../../data/practitioners'
import { MOCK_PATIENTS } from '../../data/team'
import { useStore } from '../../store/AppStore'

// Dans la démo, le professionnel connecté est le premier praticien de l'annuaire.
const ME = PRACTITIONERS[0]

export function Agenda() {
  const { bookings } = useStore()
  const mine = bookings.filter((b) => b.practitionerId === ME.id).sort((a, b) => a.date.localeCompare(b.date))
  return (
    <Page title="Mon agenda" subtitle={`${ME.name} · ${ME.specialty}`}>
      <p className="muted small">Astuce démo : en rôle Joueur, réserve un créneau avec {ME.name} pour le voir apparaître ici.</p>
      <Section title="Rendez-vous à venir">
        {mine.length === 0 ? <Empty>Aucun rendez-vous réservé via l’application.</Empty> : (
          <div className="grid">
            {mine.map((b) => (
              <Card key={b.id}>
                <div className="row-between">
                  <strong>{b.patientName}</strong>
                  <Badge tone="primary">{b.mode === 'visio' ? 'Visio' : 'Cabinet'}</Badge>
                </div>
                <p>{new Date(b.date).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</p>
                <p className="muted small">Motif : {b.reason}</p>
              </Card>
            ))}
          </div>
        )}
      </Section>
    </Page>
  )
}

export function Patients() {
  const { bookings } = useStore()
  const fromApp = bookings.filter((b) => b.practitionerId === ME.id).map((b) => ({ name: b.patientName, reason: b.reason, date: 'via l’app' }))
  const list = [...fromApp, ...MOCK_PATIENTS]
  return (
    <Page title="Mes patients" subtitle="Joueurs suivis">
      <ul className="list">
        {list.map((p, i) => (
          <li key={i} className="list-item">
            <strong>{p.name}</strong>
            <span className="muted">{p.reason}</span>
            <span className="small">{p.date}</span>
          </li>
        ))}
      </ul>
    </Page>
  )
}
