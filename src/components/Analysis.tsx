import { Lightbulb } from 'lucide-react'
import { ANALYZERS, KIND_ANALYZERS, plural, regularityLabel, trend } from '../games/analysis'
import type { GameMeta } from '../games/registry'
import { todayKey, useStore } from '../store/AppStore'
import { sleepHours } from '../screens/joueur/sleep'
import { Badge, Card, Section } from './ui'

const signed = (n: number) => `${n > 0 ? '+' : ''}${n} %`

/** Explication de la dernière partie et analyse des statistiques du jeu. */
export function ResultAnalysis({ game }: { game: GameMeta }) {
  const { results, sleepLogs } = useStore()
  const mine = results.filter((r) => r.gameId === game.id)
  const analyze = ANALYZERS[game.id] ?? (game.kind && KIND_ANALYZERS[game.kind])
  if (mine.length === 0 || !analyze) return null

  const last = mine[mine.length - 1]
  const lastNight = sleepLogs.find((l) => l.date === todayKey())
  const ins = analyze(last, { sleepLastNight: lastNight && sleepHours(lastNight) })
  const t = trend(mine, game.higherIsBetter)

  const progress: [string, string][] = [
    mine.length === 1 && ['Première partie', 'Joue encore quelques fois pour voir si tu progresses.'] as [string, string],
    mine.length > 1 && t.lastVsAvg !== 0 && ['Par rapport à ta moyenne', `Ta dernière partie est ${t.lastVsAvg > 0 ? 'meilleure' : 'moins bonne'} que ta moyenne (${signed(t.lastVsAvg)}).`] as [string, string],
    mine.length > 1 && ['Progression', t.progress === null ? 'Encore quelques parties et tu verras ta progression (il en faut 8).' : t.progress > 0 ? `Tu progresses : ${signed(t.progress)} sur tes 5 dernières parties, par rapport aux 5 d’avant.` : t.progress < 0 ? `Petite baisse (${signed(t.progress)}) sur tes 5 dernières parties. Fatigue ? Pas assez joué ?` : 'Niveau stable sur tes 10 dernières parties.'] as [string, string],
    t.variation !== null && t.variation >= 20 && ['Régularité', 'Tes scores changent beaucoup d’une partie à l’autre. Joue toujours au même moment, après l’échauffement, pour mieux comparer.'] as [string, string],
    ['Cette semaine', `${plural(t.weekCount, 'partie')} ces 7 derniers jours${t.weekCount < 3 ? '. Essaie d’en faire au moins 3 par semaine.' : '.'}`] as [string, string],
  ].filter((x): x is [string, string] => !!x)

  return (
    <Section title="Analyse">
      <Card>
        <div className="row-between">
          <h3 className="card-title">Dernière partie : {last.score} {game.unit}</h3>
          <Badge tone={ins.tone}>{ins.level}</Badge>
        </div>
        {ins.sections.map((r) => (
          <div key={r.title} className="result-section">
            <h4>{r.title}</h4>
            <p>{r.text}</p>
          </div>
        ))}
      </Card>

      {ins.tips.length > 0 && (
        <Card className="highlight accent">
          <h3 className="card-title"><Lightbulb /> Pour progresser</h3>
          {ins.tips.map((tip) => <p key={tip}>{tip}</p>)}
        </Card>
      )}

      <Card>
        <h3 className="card-title">Ta progression</h3>
        <div className="stat-row">
          <div className="stat">
            <span className="stat-value">{t.recentAvg}<small> {game.unit}</small></span>
            <span className="muted">Moy. 5 dern.</span>
          </div>
          <div className="stat">
            <span className="stat-value">{t.progress === null ? '–' : signed(t.progress)}</span>
            <span className="muted">Progression</span>
          </div>
          <div className="stat">
            <span className="stat-value">{t.variation === null ? '–' : regularityLabel(t.variation)}</span>
            <span className="muted">Régularité</span>
          </div>
        </div>
        <details className="more">
          <summary>Voir le détail</summary>
          {progress.map(([title, text]) => (
            <div key={title} className="result-section">
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </details>
      </Card>
      <p className="muted small">Repères indicatifs pour t’entraîner, pas un diagnostic médical.</p>
    </Section>
  )
}
