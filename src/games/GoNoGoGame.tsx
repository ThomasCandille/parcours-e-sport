import { plural } from './analysis'
import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './types'

const TOTAL = 25

export default function GoNoGoGame({ onFinish }: GameProps) {
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [n, setN] = useState(0)
  const [stim, setStim] = useState<'go' | 'nogo' | null>(null)
  const [feedback, setFeedback] = useState('')
  // commission = clic sur rouge (impulsivité), omission = vert manqué (inattention)
  const score = useRef({ ok: 0, errors: 0, commission: 0, omission: 0, rtSum: 0, rtN: 0 })
  const shownAt = useRef(0)
  const answered = useRef(false)

  useEffect(() => {
    if (!running) return
    if (n >= TOTAL) {
      setRunning(false)
      setDone(true)
      setStim(null)
      const pct = Math.round((score.current.ok / TOTAL) * 100)
      const { errors, commission, omission, rtSum, rtN } = score.current
      onFinish(pct, plural(errors, 'erreur'), { commission, omission, rt: rtN ? Math.round(rtSum / rtN) : 0 })
      return
    }
    answered.current = false
    const s = Math.random() < 0.7 ? 'go' : 'nogo'
    setStim(s)
    shownAt.current = performance.now()
    const hide = window.setTimeout(() => {
      if (!answered.current) {
        if (s === 'nogo') score.current.ok++
        else {
          score.current.errors++
          score.current.omission++
        }
      }
      setStim(null)
    }, 650)
    const next = window.setTimeout(() => setN((x) => x + 1), 650 + 350 + Math.random() * 400)
    return () => {
      window.clearTimeout(hide)
      window.clearTimeout(next)
    }
  }, [n, running, onFinish])

  const tap = () => {
    if (!running || !stim || answered.current) return
    answered.current = true
    if (stim === 'go') {
      score.current.ok++
      score.current.rtSum += performance.now() - shownAt.current
      score.current.rtN++
      setFeedback('✓')
    } else {
      score.current.errors++
      score.current.commission++
      setFeedback('✗ pas sur le rouge !')
    }
    window.setTimeout(() => setFeedback(''), 400)
  }

  return (
    <div className="game">
      <p className="muted">Un cercle s’affiche. Vert : touche vite. Rouge : ne touche pas.</p>
      <div className="arena gonogo" onPointerDown={tap}>
        {running && stim && <div className={`stimulus stim-${stim}`} />}
        {running && <span className="feedback">{feedback}</span>}
        {!running && (
          <button className="btn arena-start" onClick={() => { score.current = { ok: 0, errors: 0, commission: 0, omission: 0, rtSum: 0, rtN: 0 }; setDone(false); setN(0); setRunning(true) }}>
            {done ? 'Rejouer' : `Démarrer (${TOTAL} cercles)`}
          </button>
        )}
      </div>
      {running && <p className="muted">{n} / {TOTAL}</p>}
    </div>
  )
}
