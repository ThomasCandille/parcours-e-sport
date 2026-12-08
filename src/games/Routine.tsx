import { CircleCheck } from 'lucide-react'
import { useEffect, useState, type ComponentType } from 'react'
import type { GameProps } from './types'

export interface Step {
  label: string
  detail?: string
  seconds: number
  /** animation du cercle de respiration */
  breath?: 'in' | 'out' | 'hold'
}

/** Étapes d'une respiration rythmée : [inspire, pause, expire, pause] en secondes, répétées. */
export function breathing(cycles: number, [inhale, hold, exhale, hold2]: [number, number, number, number]): Step[] {
  const one: Step[] = [
    { label: 'Inspire', detail: 'Par le nez. Ton ventre se gonfle.', seconds: inhale, breath: 'in' },
    ...(hold ? [{ label: 'Garde l’air', seconds: hold, breath: 'hold' as const }] : []),
    { label: 'Souffle', detail: 'Lentement, par la bouche.', seconds: exhale, breath: 'out' },
    ...(hold2 ? [{ label: 'Attends', detail: 'Sans reprendre d’air.', seconds: hold2, breath: 'hold' as const }] : []),
  ]
  return Array.from({ length: cycles }, () => one).flat()
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Crée un exercice guidé étape par étape avec minuteur. Score = minutes réalisées. */
export function makeRoutine(steps: Step[]): ComponentType<GameProps> {
  const total = steps.reduce((a, s) => a + s.seconds, 0)

  return function Routine({ onFinish }: GameProps) {
    const [i, setI] = useState(-1)
    const [left, setLeft] = useState(0)
    const [paused, setPaused] = useState(false)
    const [doneSecs, setDoneSecs] = useState(0)
    const running = i >= 0 && i < steps.length

    useEffect(() => {
      if (!running || paused) return
      const id = window.setTimeout(() => {
        if (left > 1) return setLeft(left - 1)
        setDoneSecs((d) => d + steps[i].seconds)
        const ni = i + 1
        setI(ni)
        if (ni < steps.length) setLeft(steps[ni].seconds)
      }, 1000)
      return () => window.clearTimeout(id)
    }, [running, paused, left, i])

    useEffect(() => {
      if (i === steps.length) onFinish(Math.max(1, Math.round(doneSecs / 60)), `${steps.length} étapes`, { seconds: doneSecs, completed: 1 })
    }, [i, doneSecs, onFinish])

    const start = () => {
      setDoneSecs(0)
      setPaused(false)
      setI(0)
      setLeft(steps[0].seconds)
    }

    if (i === -1)
      return (
        <div className="game">
          <p className="muted">{steps.length} étapes · {fmt(total)}</p>
          <ol className="routine-steps">
            {steps.filter((s, k) => steps.findIndex((x) => x.label === s.label && x.detail === s.detail) === k).map((s) => (
              <li key={s.label + s.detail}>{s.label}{s.detail ? ` : ${s.detail}` : ''}</li>
            ))}
          </ol>
          <button className="btn" onClick={start}>Commencer</button>
        </div>
      )

    if (!running)
      return (
        <div className="game">
          <p className="big"><CircleCheck /></p>
          <p>Routine terminée en {fmt(doneSecs)}. Bien joué !</p>
          <button className="btn" onClick={start}>Refaire</button>
        </div>
      )

    const s = steps[i]
    return (
      <div className="game">
        <p className="muted">Étape {i + 1} / {steps.length}</p>
        {s.breath && <div className={`breath breath-${s.breath}`} style={{ transitionDuration: `${s.seconds}s` }} aria-hidden />}
        <p className="routine-label">{s.label}</p>
        {s.detail && <p>{s.detail}</p>}
        <p className="big">{left}s</p>
        <div className="progress"><div style={{ width: `${((doneSecs + s.seconds - left) / total) * 100}%` }} /></div>
        <div className="row-between">
          <button className="btn btn-ghost btn-small" onClick={() => setPaused(!paused)}>{paused ? 'Reprendre' : 'Pause'}</button>
          <button className="btn btn-ghost btn-small" onClick={() => setLeft(1)}>Étape suivante</button>
        </div>
      </div>
    )
  }
}
