import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './types'

const ROUNDS = 5
type Phase = 'idle' | 'waiting' | 'go' | 'early' | 'shown' | 'done'

export default function ReactionGame({ onFinish }: GameProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [times, setTimes] = useState<number[]>([])
  const start = useRef(0)
  const timer = useRef<number | undefined>(undefined)
  const early = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const arm = () => {
    setPhase('waiting')
    timer.current = window.setTimeout(() => {
      start.current = performance.now()
      setPhase('go')
    }, 1200 + Math.random() * 2500)
  }

  const tap = () => {
    if (phase === 'idle' || phase === 'early' || phase === 'shown') return arm()
    if (phase === 'waiting') {
      window.clearTimeout(timer.current)
      early.current++
      return setPhase('early')
    }
    if (phase === 'go') {
      const t = Math.round(performance.now() - start.current)
      const next = [...times, t]
      setTimes(next)
      if (next.length >= ROUNDS) {
        const avg = Math.round(next.reduce((a, b) => a + b, 0) / next.length)
        setPhase('done')
        const best = Math.min(...next)
        const worst = Math.max(...next)
        onFinish(avg, `meilleur ${best} ms`, { best, worst, spread: worst - best, early: early.current })
      } else setPhase('shown')
    }
  }

  const last = times[times.length - 1]
  const label: Record<Phase, string> = {
    idle: 'Touche pour commencer. Attends que l’écran devienne vert, puis touche le plus vite possible.',
    waiting: 'Attends le vert…',
    go: 'TOUCHE !',
    early: 'Trop tôt ! Attends le vert. Touche pour réessayer.',
    shown: `${last} ms. Touche pour continuer`,
    done: `Moyenne : ${Math.round(times.reduce((a, b) => a + b, 0) / Math.max(1, times.length))} ms`,
  }

  return (
    <div className="game">
      <p className="muted">
        Essai {Math.min(times.length + (phase === 'done' ? 0 : 1), ROUNDS)} / {ROUNDS}
      </p>
      <button className={`reaction-pad pad-${phase}`} onPointerDown={tap} disabled={phase === 'done'}>
        {label[phase]}
      </button>
      {phase === 'done' && (
        <button className="btn" onClick={() => { setTimes([]); early.current = 0; setPhase('idle') }}>
          Rejouer
        </button>
      )}
    </div>
  )
}
