import { Check, Flame } from 'lucide-react'
import { Badge, Card, Locked, Page, Section } from '../../components/ui'
import { DOMAINS } from '../../config/domains'
import { getPractitioner } from '../../data/practitioners'
import { GAMES, dailyProgram } from '../../games/registry'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { CheckupResult } from './Checkup'
import { IncludedVisitsCard } from './Rdv'

/** Nombre de jours d'affilée avec au moins un exercice, jusqu'à aujourd'hui (ou hier si rien encore aujourd'hui). */
function streakDays(days: string[]) {
  const set = new Set(days)
  const d = new Date(`${todayKey()}T12:00Z`)
  if (!set.has(todayKey())) d.setUTCDate(d.getUTCDate() - 1)
  let n = 0
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setUTCDate(d.getUTCDate() - 1) }
  return n
}

export function Home() {
  const { userName, bookings, results, checkups, hasFeature } = useStore()
  const upcoming = bookings.filter((b) => new Date(b.date) > new Date()).sort((a, b) => a.date.localeCompare(b.date))
  const lastCheckup = checkups.at(-1)
  const today = todayKey()
  const doneToday = new Set(results.filter((r) => r.date.startsWith(today)).map((r) => r.gameId))

  const program = dailyProgram(lastCheckup?.scores, hasFeature, today, userName)
  const doneCount = program.filter((g) => doneToday.has(g.id)).length
  const streak = streakDays(results.map((r) => r.date.slice(0, 10)))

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
          <span className="link">Commencer</span>
        </Card>
      )}

      <Section title={`Programme du jour · ${doneCount}/${program.length}`}>
        <div className="progress"><div style={{ width: `${(doneCount / program.length) * 100}%` }} /></div>
        {doneCount === program.length && (
          <Card className="highlight" onClick={() => navigate('/exercices')}>
            <strong><Check /> Programme du jour terminé, bravo !</strong>
            <p className="muted">{streak > 1 ? <><Flame /> {streak} jours d’affilée. </> : ''}Envie d’aller plus loin ? Choisis un exercice bonus dans le Programme.</p>
          </Card>
        )}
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
