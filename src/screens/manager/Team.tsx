import { MessageCircle, Moon, Zap } from 'lucide-react'
import { Fragment, useState } from 'react'
import { Badge, Card, Empty, Page, Section } from '../../components/ui'
import { getPractitioner } from '../../data/practitioners'
import { TEAM, TEAM_LEAGUE, TEAM_NAME, type TeamPlayer } from '../../data/team'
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

/** Action conseillée au coach selon l'état du joueur. */
const ACTION = {
  ok: 'Rien à signaler : garder le rythme actuel.',
  attention: 'À surveiller : en parler au prochain point individuel.',
  alerte: 'Proposer un RDV avec un praticien avant le prochain scrim.',
}

export function Team() {
  const roster = useRoster()
  const [open, setOpen] = useState<string | null>(null)
  const withData = roster.filter((p) => p.sleepAvg > 0)
  const avgSleep = withData.reduce((s, p) => s + p.sleepAvg, 0) / Math.max(1, withData.length)
  const alerts = roster.filter((p) => p.status !== 'ok').length

  return (
    <Page title={TEAM_NAME} subtitle={`${TEAM_LEAGUE} · suivi de l’équipe`}>
      <div className="stat-row">
        <div className="stat"><span className="stat-value">{roster.length}</span><span className="muted">Joueurs</span></div>
        <div className="stat"><span className="stat-value">{avgSleep.toFixed(1)} h</span><span className="muted">Sommeil moy.</span></div>
        <div className="stat"><span className="stat-value">{alerts}</span><span className="muted">Alertes</span></div>
      </div>
      <Section title="Joueurs">
        <p className="muted small"><Moon /> sommeil moyen · <Zap /> temps de réaction · <MessageCircle /> communication</p>
        <div className="grid">
          {roster.map((p) => (
            <Card key={p.id} className={open === p.id ? 'expandable open' : 'expandable'} onClick={() => setOpen(open === p.id ? null : p.id)}>
              <div className="row-between">
                <h3 className="card-title">{p.pseudo}</h3>
                <Badge tone={TONE[p.status]}>{LABEL[p.status]}</Badge>
              </div>
              <p className="muted">{p.role}</p>
              <div className="mini-stats">
                <span aria-label="Sommeil moyen"><Moon /> {p.sleepAvg ? `${p.sleepAvg} h` : '–'}</span>
                <span aria-label="Temps de réaction"><Zap /> {p.reactionAvg ? `${p.reactionAvg} ms` : '–'}</span>
                <span aria-label="Communication"><MessageCircle /> {p.commScore ? `${p.commScore}/100` : '–'}</span>
              </div>
              <p className="small">{p.note}</p>
              {open === p.id && (
                <div className="result-section">
                  <h4>Conseil</h4>
                  <p>{ACTION[p.status]}</p>
                  {p.sleepAvg > 0 && p.sleepAvg < 7 && <p className="muted small">Moins de 7 h de sommeil en moyenne : risque de baisse des réflexes.</p>}
                </div>
              )}
            </Card>
          ))}
        </div>
      </Section>
    </Page>
  )
}

/** Prochain jour de la semaine (0 = dimanche) à l'heure donnée. */
function nextWeekday(day: number, h: number, m = 0) {
  const d = new Date()
  d.setHours(h, m, 0, 0)
  d.setDate(d.getDate() + ((day - d.getDay() + 7) % 7 || 7))
  return d.toISOString()
}

export function TeamPlanning() {
  const { bookings, userName } = useStore()
  const now = new Date().toISOString()
  const events = [
    ...bookings.map((b) => { const p = getPractitioner(b.practitionerId); return { id: b.id, who: userName, what: `${p?.name} · ${p?.specialty}`, date: b.date } }),
    { id: 'm1', who: 'Rook', what: 'Camille Morel · Kinésithérapeute', date: nextWeekday(4, 14) },
    { id: 'm2', who: 'Équipe', what: 'Exercice collectif · Scénarios d’équipe + débrief', date: nextWeekday(6, 10) },
  ].filter((e) => e.date >= now).sort((a, b) => a.date.localeCompare(b.date))
  const day = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
  const time = (iso: string) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

  return (
    <Page title="Planning" subtitle="Exercices collectifs et rendez-vous des joueurs">
      <Card className="highlight">
        <strong>Tous les jours · 18:45</strong>
        <p className="muted">Équipe · Exercice collectif : Échauffement des mains avant scrims</p>
      </Card>
      <div className="grid">
        {events.length === 0 && <Empty>Rien de prévu pour l’instant.</Empty>}
        {events.map((e, i) => (
          <Fragment key={e.id}>
            {(i === 0 || day(events[i - 1].date) !== day(e.date)) && <p className="day-title">{day(e.date)}</p>}
            <Card>
              <div className="row-between">
                <strong>{e.who}</strong>
                <span className="muted">{time(e.date)}</span>
              </div>
              <p className="muted">{e.what}</p>
            </Card>
          </Fragment>
        ))}
      </div>
      <button className="btn btn-block" onClick={() => navigate('/rdv/praticiens')} disabled>Réserver pour un joueur (bientôt)</button>
    </Page>
  )
}
