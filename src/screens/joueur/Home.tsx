import { Check } from 'lucide-react'
import { Badge, Card, Locked, Page, Section } from '../../components/ui'
import { DOMAINS, DOMAIN_ORDER } from '../../config/domains'
import { getPractitioner } from '../../data/practitioners'
import { GAMES, gamesOf } from '../../games/registry'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { CheckupResult } from './Checkup'
import { IncludedVisitsCard } from './Rdv'

export function Home() {
  const { userName, bookings, results, checkups, hasFeature } = useStore()
  const upcoming = bookings.filter((b) => new Date(b.date) > new Date()).sort((a, b) => a.date.localeCompare(b.date))
  const lastCheckup = checkups.at(-1)
  const today = todayKey()
  const doneToday = new Set(results.filter((r) => r.date.startsWith(today)).map((r) => r.gameId))

  // Programme du jour : 1 exercice par domaine, en commençant par la priorité du bilan.
  const order = lastCheckup ? [...DOMAIN_ORDER].sort((a, b) => lastCheckup.scores[a] - lastCheckup.scores[b]) : DOMAIN_ORDER
  const program = order.map((d) => {
    const open = gamesOf(d).filter((g) => !g.feature || hasFeature(g.feature))
    return open.find((g) => !doneToday.has(g.id)) ?? open[0]
  })
  const doneCount = program.filter((g) => doneToday.has(g.id)).length

  return (
    <Page title={`Salut ${userName}`} subtitle="Ton parcours du jour">
      {lastCheckup ? (
        <Section title="Mon bilan" action={<button className="link" onClick={() => navigate('/bilan')}>Détails</button>}>
          <CheckupResult checkup={lastCheckup} previous={checkups.at(-2)} />
        </Section>
      ) : (
        <Card className="highlight" onClick={() => navigate('/bilan')}>
          <strong>Fais ton bilan initial</strong>
          <p className="muted">10 questions, 2 minutes : on identifie le domaine à travailler en priorité et on adapte ton programme.</p>
          <Badge tone="primary">Commencer →</Badge>
        </Card>
      )}

      <Section title={`Programme du jour · ${doneCount}/${program.length}`}>
        <div className="progress"><div style={{ width: `${(doneCount / program.length) * 100}%` }} /></div>
        <div className="checklist">
          {program.map((g) => {
            const d = DOMAINS[g.domain]
            const done = doneToday.has(g.id)
            return (
              <Card key={g.id} className={`exercise ${done ? 'done' : ''}`} onClick={() => navigate(`/${g.domain}/${g.id}`)}>
                <span className="exercise-icon" aria-hidden><d.icon /></span>
                <span className="exercise-body">
                  <span className="exercise-title">{g.title}</span>
                  <span className="kicker">{d.label}</span>
                </span>
                <span className={done ? 'check on' : 'check'} aria-label={done ? 'Fait' : 'À faire'}>{done && <Check />}</span>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section title="Programme ajusté par tes spécialistes">
        <Locked feature="programs.adjusted">
          <Card>
            <p><strong>Léa Dubois · kiné</strong> : « Ajoute Nuque et épaules 2 fois par jour pendant les semaines de scrims. »</p>
            <p><strong>Inès Garnier · psy</strong> : « Routine pré-match avant chaque match Premier. »</p>
            <p className="muted small">Mis à jour après ton dernier RDV de prévention.</p>
          </Card>
        </Locked>
      </Section>

      <Section title="Rendez-vous" action={<button className="link" onClick={() => navigate('/rdv')}>Tout voir</button>}>
        {upcoming[0] && (
          <Card onClick={() => navigate('/rdv')}>
            <strong>{getPractitioner(upcoming[0].practitionerId)?.name}</strong>
            <p className="muted">
              {getPractitioner(upcoming[0].practitionerId)?.specialty} · {new Date(upcoming[0].date).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
            </p>
            {upcoming[0].included ? <Badge tone="success">Inclus · visio 20 min</Badge> : <Badge>{upcoming[0].mode === 'visio' ? 'Visio' : 'Cabinet'}</Badge>}
          </Card>
        )}
        <IncludedVisitsCard />
      </Section>

      {results.length > 0 && (
        <Section title="Derniers exercices">
          <ul className="list">
            {[...results].reverse().slice(0, 4).map((r) => {
              const g = GAMES.find((x) => x.id === r.gameId)
              return (
                <li key={r.id} className="list-item">
                  <span>{g?.title}</span>
                  <strong>{r.score} {g?.unit}</strong>
                </li>
              )
            })}
          </ul>
        </Section>
      )}
    </Page>
  )
}
