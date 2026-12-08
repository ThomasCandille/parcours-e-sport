import { Badge, Card, Page, TierBadge } from '../../components/ui'
import { GAMES, type GameCategory } from '../../games/registry'
import { useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'

const COPY: Record<GameCategory, { title: string; subtitle: string; tip: string }> = {
  reflexes: {
    title: 'Entraînement réflexes',
    subtitle: 'Temps de réaction, précision et contrôle.',
    tip: 'Fais 5 minutes par jour, de préférence en début de session, après l’échauffement des mains.',
  },
  communication: {
    title: 'Entraînement communication',
    subtitle: 'Des annonces claires, courtes et utiles.',
    tip: 'Une bonne annonce : qui, où, combien, quel état. En moins de 3 secondes.',
  },
}

export function TrainingHub({ category }: { category: GameCategory }) {
  const { results } = useStore()
  const c = COPY[category]
  const today = new Date().toISOString().slice(0, 10)
  const playedToday = results.filter((r) => r.date.startsWith(today) && GAMES.find((g) => g.id === r.gameId)?.category === category).length

  return (
    <Page title={c.title} subtitle={c.subtitle}>
      <Card className="highlight">
        <strong>Objectif du jour</strong>
        <p>{playedToday >= 3 ? '✓ Objectif atteint, bravo !' : `${playedToday} / 3 exercices réalisés aujourd’hui`}</p>
        <div className="progress"><div style={{ width: `${Math.min(100, (playedToday / 3) * 100)}%` }} /></div>
      </Card>
      <div className="grid">
        {GAMES.filter((g) => g.category === category).map((g) => {
          const mine = results.filter((r) => r.gameId === g.id)
          return (
            <Card key={g.id} onClick={() => navigate(`/${category}/${g.id}`)}>
              <div className="row-between">
                <h3 className="card-title">{g.title}</h3>
                {g.feature && <TierBadge feature={g.feature} />}
              </div>
              <p className="muted">{g.description}</p>
              {mine.length > 0 && <Badge tone="primary">Dernier : {mine[mine.length - 1].score} {g.unit}</Badge>}
            </Card>
          )
        })}
      </div>
      <p className="muted small">💡 {c.tip}</p>
    </Page>
  )
}
