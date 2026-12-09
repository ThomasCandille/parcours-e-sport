import { Target, Timer } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './types'

const DURATION = 20

export default function AimGame({ onFinish }: GameProps) {
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [left, setLeft] = useState(DURATION)
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [target, setTarget] = useState({ x: 50, y: 50 })
  const stats = useRef({ hits: 0, misses: 0 })

  const move = () => setTarget({ x: 10 + Math.random() * 80, y: 10 + Math.random() * 80 })

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    return () => window.clearInterval(id)
  }, [running])

  // Fin de partie hors du setLeft : React peut rejouer une fonction de mise à jour (StrictMode) et enregistrer deux fois
  useEffect(() => {
    if (!running || left > 0) return
    setRunning(false)
    setDone(true)
    const { hits: h, misses: m } = stats.current
    const acc = h + m === 0 ? 0 : Math.round((h / (h + m)) * 100)
    onFinish(h, `précision ${acc} %`, { hits: h, misses: m, acc })
  }, [running, left, onFinish])

  const startGame = () => {
    stats.current = { hits: 0, misses: 0 }
    setHits(0)
    setMisses(0)
    setLeft(DURATION)
    setDone(false)
    move()
    setRunning(true)
  }

  const size = Math.max(36, 64 - hits * 1.5)

  return (
    <div className="game">
      {!running && <p className="muted">Touche le plus de cibles possible en 20 secondes. Évite de toucher à côté.</p>}
      <div className="game-hud">
        <span><Timer /> {left} s</span>
        <span><Target /> {hits}</span>
        <span className="muted">raté {misses}</span>
      </div>
      <div
        className="arena"
        onPointerDown={() => {
          if (!running) return
          stats.current.misses++
          setMisses((m) => m + 1)
        }}
      >
        {running ? (
          <button
            className="target"
            aria-label="Cible"
            style={{ left: `${target.x}%`, top: `${target.y}%`, width: size, height: size }}
            onPointerDown={(e) => {
              e.stopPropagation()
              stats.current.hits++
              setHits((h) => h + 1)
              move()
            }}
          />
        ) : (
          <button className="btn arena-start" onClick={startGame}>
            {done ? 'Rejouer' : 'Démarrer (20 s)'}
          </button>
        )}
      </div>
    </div>
  )
}
