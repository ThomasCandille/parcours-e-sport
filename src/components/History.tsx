import type { GameMeta } from '../games/registry'
import { useStore } from '../store/AppStore'
import { Empty, Locked } from './ui'

const fmtDate = (iso: string) => new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

const fmtDay = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })

// Haut de l'échelle arrondi à 1, 2 ou 5 × 10ⁿ pour des graduations lisibles
export const niceMax = (v: number) => {
  const p = 10 ** Math.floor(Math.log10(v))
  return [1, 2, 5, 10].map((m) => m * p).find((n) => n >= v)!
}

export function ScoreHistory({ game }: { game: GameMeta }) {
  const { results, hasFeature } = useStore()
  const mine = results.filter((r) => r.gameId === game.id)
  if (mine.length === 0) return <Empty>Aucune partie pour l’instant. Lance ta première session !</Empty>

  const best = mine.reduce((a, b) => (game.higherIsBetter ? (b.score > a.score ? b : a) : b.score < a.score ? b : a))
  const recent = [...mine].reverse()
  const visible = hasFeature('history.full') ? recent : recent.slice(0, 5)
  const chart = mine.slice(-12)
  const max = Math.max(...chart.map((r) => r.score), 1)
  const min = Math.min(...chart.map((r) => r.score))
  const step = niceMax(max) / 10
  // Scores groupés loin de 0 (ex. 250–340 ms) : l'échelle commence près du minimum pour voir les écarts
  const zoom = min > niceMax(max) / 2
  const bottom = zoom ? Math.floor((min * 0.9) / step) * step : 0
  const top = zoom ? Math.ceil((max * 1.05) / step) * step : niceMax(max)
  const num = (n: number) => +n.toFixed(1)
  // Plusieurs parties le même jour : la date une fois, puis l'heure
  const xLabel = (i: number) => (i > 0 && chart[i - 1].date.slice(0, 10) === chart[i].date.slice(0, 10) ? fmtTime(chart[i].date) : fmtDay(chart[i].date))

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

      <div className="chart">
        <span className="chart-unit muted">Score ({game.unit})</span>
        <div className="chart-y" aria-hidden="true">
          <span>{num(top)}</span>
          <span>{num((top + bottom) / 2)}</span>
          <span>{num(bottom)}</span>
        </div>
        <div className="bars" aria-label="Évolution des derniers scores">
          {chart.map((r) => (
            <div key={r.id} className="bar" style={{ height: `${Math.max(2, ((r.score - bottom) / (top - bottom)) * 100)}%` }} title={`${r.score} ${game.unit}, ${fmtDate(r.date)}`} />
          ))}
        </div>
        <span />
        <div className="chart-x" aria-hidden="true">
          {chart.map((r, i) => (
            <span key={r.id}>{xLabel(i)}</span>
          ))}
        </div>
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
