import { useCallback, useEffect, useRef } from 'react'
import { ResultAnalysis } from '../../components/Analysis'
import { ScoreHistory } from '../../components/History'
import { Card, Locked, Page, Section } from '../../components/ui'
import { getGame } from '../../games/registry'
import { useStore } from '../../store/AppStore'

export function GameScreen({ id, backTo }: { id: string; backTo: string }) {
  const game = getGame(id)
  const { addResult } = useStore()
  const addRef = useRef(addResult)
  useEffect(() => {
    addRef.current = addResult
  }, [addResult])
  // Callback stable : les jeux à minuterie ne redémarrent pas à chaque rendu.
  const onFinish = useCallback((score: number, detail?: string, stats?: Record<string, number>) => addRef.current({ gameId: id, score, detail, stats }), [id])

  if (!game) return <Page title="Jeu introuvable" backTo={backTo}>{null}</Page>
  const Game = game.component
  const body = (
    <>
      <Card>
        <Game onFinish={onFinish} />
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
