import { MessageCircle, Moon, Zap } from 'lucide-react'
import { Badge, Card, Page, Section } from '../../components/ui'
import { getPractitioner } from '../../data/practitioners'
import { TEAM, TEAM_NAME, type TeamPlayer } from '../../data/team'
import { useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { sleepHours } from '../joueur/sleep'

const TONE = { ok: 'success', attention: 'warning', alerte: 'danger' } as const
const LABEL = { ok: 'En forme', attention: 'À surveiller', alerte: 'Alerte' }

/** Le joueur de la démo apparaît dans l'équipe avec ses vraies données. */
function useRoster(): TeamPlayer[] {
  const { userName, results, sleepLogs } = useStore()
  const reactions = results.filter((r) => r.gameId === 'reaction')
  const comm = results.filter((r) => r.gameId === 'scenarios' || r.gameId === 'callouts')
  const sleep = sleepLogs.slice(-7)
  const me: TeamPlayer = {
    id: 'me',
    pseudo: `${userName} (vous)`,
    role: 'Joueur',
    sleepAvg: sleep.length ? +(sleep.reduce((s, l) => s + sleepHours(l), 0) / sleep.length).toFixed(1) : 0,
    reactionAvg: reactions.length ? reactions[reactions.length - 1].score : 0,
    commScore: comm.length ? Math.min(100, Math.round(comm[comm.length - 1].score / (comm[comm.length - 1].gameId === 'callouts' ? 10 : 1))) : 0,
    status: 'ok',
    note: 'Données issues de l’espace joueur',
  }
  return [me, ...TEAM]
}

export function Team() {
  const roster = useRoster()
  const withData = roster.filter((p) => p.sleepAvg > 0)
  const avgSleep = withData.reduce((s, p) => s + p.sleepAvg, 0) / Math.max(1, withData.length)
  const alerts = roster.filter((p) => p.status !== 'ok').length

  return (
    <Page title={TEAM_NAME} subtitle="Suivi global de l’équipe">
      <div className="stat-row">
        <div className="stat"><span className="stat-value">{roster.length}</span><span className="muted">Joueurs</span></div>
        <div className="stat"><span className="stat-value">{avgSleep.toFixed(1)} h</span><span className="muted">Sommeil moy.</span></div>
        <div className="stat"><span className="stat-value">{alerts}</span><span className="muted">Alertes</span></div>
      </div>
      <Section title="Joueurs">
        <div className="grid">
          {roster.map((p) => (
            <Card key={p.id}>
              <div className="row-between">
                <h3 className="card-title">{p.pseudo}</h3>
                <Badge tone={TONE[p.status]}>{LABEL[p.status]}</Badge>
              </div>
              <p className="muted">{p.role}</p>
              <div className="mini-stats">
                <span><Moon /> {p.sleepAvg ? `${p.sleepAvg} h` : '–'}</span>
                <span><Zap /> {p.reactionAvg ? `${p.reactionAvg} ms` : '–'}</span>
                <span><MessageCircle /> {p.commScore ? `${p.commScore}/100` : '–'}</span>
              </div>
              <p className="small">{p.note}</p>
            </Card>
          ))}
        </div>
      </Section>
    </Page>
  )
}

export function TeamPlanning() {
  const { bookings, userName } = useStore()
  const mock = [
    { who: 'Rook', with: 'Camille Morel · Kinésithérapeute', when: 'Jeudi 14:00' },
    { who: 'Équipe', with: 'Exercice collectif · Scénarios d’équipe + débrief', when: 'Samedi 10:00' },
    { who: 'Équipe', with: 'Exercice collectif · Échauffement des mains avant scrims', when: 'Chaque jour 18:45' },
  ]
  return (
    <Page title="Planning" subtitle="Exercices collectifs et rendez-vous des joueurs">
      <div className="grid">
        {bookings.map((b) => {
          const p = getPractitioner(b.practitionerId)
          return (
            <Card key={b.id}>
              <strong>{userName}</strong>
              <p className="muted">{p?.name} · {p?.specialty}</p>
              <p>{new Date(b.date).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
            </Card>
          )
        })}
        {mock.map((m) => (
          <Card key={m.who + m.when}>
            <strong>{m.who}</strong>
            <p className="muted">{m.with}</p>
            <p>{m.when}</p>
          </Card>
        ))}
      </div>
      <button className="btn btn-block" onClick={() => navigate('/rdv/praticiens')} disabled>Réserver pour un joueur (bientôt)</button>
    </Page>
  )
}
