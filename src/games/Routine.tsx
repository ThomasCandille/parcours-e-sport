import { CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { GameProps } from './types'

export interface Step {
  label: string
  detail?: string
  seconds: number
  /** animation de la vague de respiration */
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

/** Crée un exercice guidé étape par étape avec minuteur. Score = minutes réalisées.
 *  `video` : extrait affiché et joué (avec le son) pendant la routine, à partir de `start` secondes. */
export function makeRoutine(steps: Step[], video?: { src: string; start: number }): ComponentType<GameProps> {
  const total = steps.reduce((a, s) => a + s.seconds, 0)

  return function Routine({ onFinish }: GameProps) {
    const [i, setI] = useState(-1)
    const [left, setLeft] = useState(0)
    const [paused, setPaused] = useState(false)
    const [doneSecs, setDoneSecs] = useState(0)
    const [skipped, setSkipped] = useState(false)
    const running = i >= 0 && i < steps.length
    const player = useRef<HTMLVideoElement>(null)

    // La vidéo suit la routine : pause, reprise, fin ou sortie de l'écran
    useEffect(() => {
      const a = player.current
      if (!a) return
      if (running && !paused) a.play().catch(() => {})
      else a.pause()
    }, [running, paused])
    useEffect(() => () => player.current?.pause(), [])
    // Le minuteur et la vidéo dérivent (pause, étape sautée) : on recale la vidéo au début de chaque étape
    useEffect(() => {
      const a = player.current
      if (!a || !video || i < 0 || i >= steps.length) return
      const expected = video.start + steps.slice(0, i).reduce((t, s) => t + s.seconds, 0)
      if (Math.abs(a.currentTime - expected) > 0.4) a.currentTime = expected
    }, [i])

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
      if (i === steps.length) onFinish(Math.max(1, Math.round(doneSecs / 60)), skipped ? 'Exercice passé' : `${steps.length} étapes`, { seconds: doneSecs, completed: skipped ? 0 : 1 })
    }, [i, doneSecs, skipped, onFinish])

    const start = () => {
      setDoneSecs(0)
      setSkipped(false)
      setPaused(false)
      setI(0)
      setLeft(steps[0].seconds)
      if (player.current && video) {
        player.current.currentTime = video.start
        player.current.play().catch(() => {}) // dans le clic, sinon Safari bloque le son
      }
    }

    const nextStep = () => {
      if (player.current) player.current.currentTime += left - 1
      setLeft(1)
    }

    // Va directement à la fin en comptant seulement le temps réellement fait
    const skip = () => {
      setDoneSecs((d) => d + steps[i].seconds - left)
      setSkipped(true)
      setI(steps.length)
    }

    const body = () => {
    if (i === -1)
      return (
        <div className="game">
          <p className="muted">{steps.length} étapes · {fmt(total)}</p>
          <button className="btn btn-jade btn-block" onClick={start}>Commencer</button>
        </div>
      )

    if (!running)
      return (
        <div className="game">
          <p className="big"><CircleCheck /></p>
          <p>{skipped ? `Exercice passé après ${fmt(doneSecs)}.` : `Routine terminée en ${fmt(doneSecs)}. Bien joué !`}</p>
          <button className="btn" onClick={start}>Refaire</button>
        </div>
      )

    const s = steps[i]
    // Pendant « Garde l’air », la vague reste au niveau atteint à l’étape d’avant (haut après inspire, bas après souffle)
    const level = steps.slice(0, i + 1).findLast((x) => x.breath && x.breath !== 'hold')?.breath
    return (
      <div className="game">
        <p className="muted">Étape {i + 1} / {steps.length}</p>
        {s.breath && (
          <div className={`wave wave-${s.breath}`} style={{ animationPlayState: paused ? 'paused' : 'running' }} aria-hidden>
            <div className="wave-water" style={{ animationDuration: `${s.seconds}s`, height: level === 'in' ? '85%' : '15%' }}>
              <svg className="wave-crest" viewBox="0 0 200 20" preserveAspectRatio="none">
                <path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0 Z" />
              </svg>
            </div>
          </div>
        )}
        <p className="routine-label">{s.label}</p>
        {s.detail && <p>{s.detail}</p>}
        <p className="big">{left}s</p>
        <div className="progress"><div style={{ width: `${((doneSecs + s.seconds - left) / total) * 100}%` }} /></div>
        <div className="row-between">
          <button className="btn btn-ghost btn-small" onClick={() => setPaused(!paused)}>{paused ? 'Reprendre' : 'Pause'}</button>
          <button className="btn btn-ghost btn-small" onClick={nextStep}>Étape suivante</button>
        </div>
        <button className="btn btn-ghost btn-small" onClick={skip}>Passer l’exercice</button>
      </div>
    )
    }

    // Même position dans le fragment à chaque rendu : la vidéo n'est pas recréée entre les étapes
    const clip = video && <video ref={player} className="routine-video" src={`${video.src}#t=${video.start}`} playsInline preload="metadata" />
    return <>{clip}{body()}</>
  }
}
