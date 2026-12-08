import { Badge, Card, Page, Section } from '../../components/ui'
import { getPractitioner } from '../../data/practitioners'
import { GAMES } from '../../games/registry'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { sleepHours } from './sleep'

export function Home() {
  const { userName, bookings, results, sleepLogs, hydration } = useStore()
  const upcoming = bookings.filter((b) => new Date(b.date) > new Date()).sort((a, b) => a.date.localeCompare(b.date))
  const lastSleep = [...sleepLogs].sort((a, b) => b.date.localeCompare(a.date))[0]
  const water = hydration[todayKey()] ?? 0
  const reaction = results.filter((r) => r.gameId === 'reaction').at(-1)

  return (
    <Page title={`Salut ${userName} 👋`} subtitle="Ton parcours du jour">
      <div className="stat-row">
        <button className="stat" onClick={() => navigate('/sante')}>
          <span className="stat-value">{lastSleep ? `${sleepHours(lastSleep).toFixed(1)} h` : '–'}</span>
          <span className="muted">Sommeil</span>
        </button>
        <button className="stat" onClick={() => navigate('/nutrition')}>
          <span className="stat-value">{water} / 8</span>
          <span className="muted">Verres d’eau</span>
        </button>
        <button className="stat" onClick={() => navigate('/reflexes/reaction')}>
          <span className="stat-value">{reaction ? `${reaction.score}` : '–'}</span>
          <span className="muted">Réaction (ms)</span>
        </button>
      </div>

      <Section title="Programme du jour">
        <div className="checklist">
          <Card onClick={() => navigate('/sante')}>☐ Échauffement des mains (3 min)</Card>
          <Card onClick={() => navigate('/reflexes')}>☐ 3 exercices de réflexes</Card>
          <Card onClick={() => navigate('/communication')}>☐ 1 exercice de communication</Card>
          <Card onClick={() => navigate('/sante')}>☐ Noter ta nuit</Card>
        </div>
      </Section>

      <Section title="Prochain rendez-vous" action={<button className="link" onClick={() => navigate('/sante/praticiens')}>Prendre RDV</button>}>
        {upcoming[0] ? (
          <Card onClick={() => navigate('/sante/rdv')}>
            <strong>{getPractitioner(upcoming[0].practitionerId)?.name}</strong>
            <p className="muted">
              {getPractitioner(upcoming[0].practitionerId)?.specialty} · {new Date(upcoming[0].date).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
            </p>
            <Badge>{upcoming[0].mode === 'visio' ? 'Visio' : 'Cabinet'}</Badge>
          </Card>
        ) : (
          <Card onClick={() => navigate('/sante/praticiens')}>
            <p>Aucun rendez-vous prévu.</p>
            <p className="muted">Trouve un kiné, un ostéo, un psy du sport, un nutritionniste ou un ophtalmo spécialisés e-sport.</p>
          </Card>
        )}
      </Section>

      <Section title="Derniers scores">
        {results.length === 0 ? (
          <p className="muted">Pas encore de partie. Lance un exercice !</p>
        ) : (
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
        )}
      </Section>
    </Page>
  )
}
