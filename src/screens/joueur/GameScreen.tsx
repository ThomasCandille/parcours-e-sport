import { ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ResultAnalysis } from '../../components/Analysis'
import { ScoreHistory } from '../../components/History'
import { Card, Locked, Page, Section } from '../../components/ui'
import { dailyProgram, gamesOf, getGame } from '../../games/registry'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'

export function GameScreen({ id, backTo }: { id: string; backTo: string }) {
  const game = getGame(id)
  const { addResult, checkups, hasFeature, userName } = useStore()
  const [finishedId, setFinishedId] = useState<string>()
  const addRef = useRef(addResult)
  useEffect(() => {
    addRef.current = addResult
  }, [addResult])
  // Callback stable : les jeux à minuterie ne redémarrent pas à chaque rendu.
  const onFinish = useCallback((score: number, detail?: string, stats?: Record<string, number>) => {
    addRef.current({ gameId: id, score, detail, stats })
    setFinishedId(id)
  }, [id])

  if (!game) return <Page title="Jeu introuvable" backTo={backTo}>{null}</Page>
  const Game = game.component
  // Suivant : dans le programme du jour si l'exercice en fait partie, sinon dans son domaine
  const program = dailyProgram(checkups.at(-1)?.scores, hasFeature, todayKey(), userName)
  const list = program.some((g) => g.id === id) ? program : gamesOf(game.domain).filter((g) => !g.feature || hasFeature(g.feature))
  const next = list[list.findIndex((g) => g.id === id) + 1]
  const body = (
    <>
      <Card>
        <Game onFinish={onFinish} />
        {finishedId === id && next && (
          <button className="btn btn-jade btn-block" onClick={() => navigate(`/${next.domain}/${next.id}`)}>
            Exercice suivant : {next.title} <ArrowRight />
          </button>
        )}
      </Card>
      <ResultAnalysis game={game} />
      <Section title="Historique">
        <ScoreHistory game={game} />
      </Section>
    </>
  )

  return (
    <Page title={game.title} subtitle={game.description} backTo={backTo}>
      {game.feature ? <Locked feature={game.feature}>{body}</Locked> : body}
    </Page>
  )
}
