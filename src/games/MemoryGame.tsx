import { useEffect, useState } from 'react'
import type { GameProps } from './types'

const CALLS = ['Site A', 'Site B', 'Mid', 'Rotate', 'Push', 'Save']

export default function MemoryGame({ onFinish }: GameProps) {
  const [seq, setSeq] = useState<number[]>([])
  const [showing, setShowing] = useState(-1)
  const [input, setInput] = useState<number[]>([])
  const [phase, setPhase] = useState<'idle' | 'show' | 'input' | 'over'>('idle')

  useEffect(() => {
    if (phase !== 'show') return
    let k = 0
    const id = window.setInterval(() => {
      if (k >= seq.length * 2) {
        window.clearInterval(id)
        setShowing(-1)
        setPhase('input')
        return
      }
      setShowing(k % 2 === 0 ? seq[k / 2] : -1)
      k++
    }, 450)
    return () => window.clearInterval(id)
  }, [phase, seq])

  const startRound = (s: number[]) => {
    setSeq(s)
    setInput([])
    setPhase('show')
  }

  const press = (c: number) => {
    if (phase !== 'input') return
    const next = [...input, c]
    if (seq[next.length - 1] !== c) {
      setPhase('over')
      onFinish(seq.length - 1, `séquence de ${seq.length - 1} annonces`)
      return
    }
    setInput(next)
    if (next.length === seq.length) window.setTimeout(() => startRound([...seq, Math.floor(Math.random() * CALLS.length)]), 500)
  }

  return (
    <div className="game">
      <p className="muted">
        {phase === 'idle' && 'Des boutons s’allument un par un. Retiens l’ordre, puis touche-les dans le même ordre. La suite s’allonge à chaque fois.'}
        {phase === 'show' && 'Regarde bien…'}
        {phase === 'input' && `À toi : ${input.length} / ${seq.length}`}
        {phase === 'over' && `Terminé : ${Math.max(0, seq.length - 1)} annonces retenues`}
      </p>
      <div className="memory-grid">
        {CALLS.map((c, i) => (
          <button key={c} className={showing === i ? 'memory-btn lit' : 'memory-btn'} onClick={() => press(i)} disabled={phase !== 'input'}>
            {c}
          </button>
        ))}
      </div>
      {(phase === 'idle' || phase === 'over') && (
        <button className="btn" onClick={() => startRound([Math.floor(Math.random() * CALLS.length), Math.floor(Math.random() * CALLS.length)])}>
          {phase === 'over' ? 'Rejouer' : 'Commencer'}
        </button>
      )}
    </div>
  )
}
