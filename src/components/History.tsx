import type { GameMeta } from '../games/registry'
import { useStore } from '../store/AppStore'
import { Empty, Locked } from './ui'

const fmtDate = (iso: string) => new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

export function ScoreHistory({ game }: { game: GameMeta }) {
  const { results, hasFeature } = useStore()
  const mine = results.filter((r) => r.gameId === game.id)
  if (mine.length === 0) return <Empty>Aucune partie pour l’instant. Lance ta première session !</Empty>

  const best = mine.reduce((a, b) => (game.higherIsBetter ? (b.score > a.score ? b : a) : b.score < a.score ? b : a))
  const recent = [...mine].reverse()
  const visible = hasFeature('history.full') ? recent : recent.slice(0, 5)
  const chart = mine.slice(-12)
  const max = Math.max(...chart.map((r) => r.score), 1)

  return (
    <div className="history">
      <div className="stat-row">
        <div className="stat">
          <span className="stat-value">
            {best.score}
            <small> {game.unit}</small>
          </span>
          <span className="muted">Record</span>
        </div>
        <div className="stat">
          <span className="stat-value">{mine.length}</span>
          <span className="muted">Parties</span>
        </div>
        <div className="stat">
          <span className="stat-value">
            {mine[mine.length - 1].score}
            <small> {game.unit}</small>
          </span>
          <span className="muted">Dernier</span>
        </div>
      </div>

      <div className="bars" aria-label="Évolution des derniers scores">
        {chart.map((r) => (
          <div key={r.id} className="bar" style={{ height: `${Math.max(6, (r.score / max) * 100)}%` }} title={`${r.score} ${game.unit}`} />
        ))}
      </div>
      <p className="muted small">{game.higherIsBetter ? 'Plus c’est haut, mieux c’est.' : 'Plus c’est bas, mieux c’est.'}</p>

      <ul className="list">
        {visible.map((r) => (
          <li key={r.id} className="list-item">
            <span>{fmtDate(r.date)}</span>
            <span className="muted">{r.detail}</span>
            <strong>
              {r.score} {game.unit}
            </strong>
          </li>
        ))}
      </ul>
      {recent.length > 5 && <Locked feature="history.full">{null}</Locked>}
    </div>
  )
}
