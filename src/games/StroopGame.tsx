import { plural } from './analysis'
import { Check, Timer } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { GameProps } from './types'

const DURATION = 30
const COLORS = [
  { name: 'ROUGE', css: '#dc2626' },
  { name: 'BLEU', css: '#2563eb' },
  { name: 'VERT', css: '#16a34a' },
  { name: 'JAUNE', css: '#ca8a04' },
]

const pick = () => {
  const word = Math.floor(Math.random() * COLORS.length)
  // 2 fois sur 3 la couleur ne correspond pas au mot (le cas difficile)
  const ink = Math.random() < 0.33 ? word : (word + 1 + Math.floor(Math.random() * (COLORS.length - 1))) % COLORS.length
  return { word, ink, at: performance.now() }
}

/** Test de Stroop : touche la couleur de l'encre, pas le mot écrit. */
export default function StroopGame({ onFinish }: GameProps) {
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [left, setLeft] = useState(DURATION)
  const [card, setCard] = useState(pick)
  const [flash, setFlash] = useState('')
  const [hits, setHits] = useState(0)
  const stats = useRef({ correct: 0, errors: 0, traps: 0, rtSum: 0 })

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
    const { correct, errors, traps, rtSum } = stats.current
    onFinish(correct, plural(errors, 'erreur'), { correct, errors, traps, rt: correct ? Math.round(rtSum / correct) : 0 })
  }, [running, left, onFinish])

  const answer = (k: number) => {
    if (!running) return
    if (k === card.ink) {
      stats.current.correct++
      stats.current.rtSum += performance.now() - card.at
      setHits((h) => h + 1)
      setFlash('✓')
    } else {
      stats.current.errors++
      // piège : on a répondu le mot écrit au lieu de la couleur
      if (k === card.word) stats.current.traps++
      setFlash('✗')
    }
    setCard(pick())
  }

  return (
    <div className="game">
      <div className="game-hud">
        <span><Timer /> {left} s</span>
        <span>{flash}</span>
        <span><Check /> {hits}</span>
      </div>
      {running ? (
        <>
          <p className="stroop-word" style={{ color: COLORS[card.ink].css }}>{COLORS[card.word].name}</p>
          <div className="stroop-grid">
            {COLORS.map((c, k) => (
              <button key={c.name} className="choice" style={{ borderColor: c.css }} onClick={() => answer(k)}>
                <span className="stroop-dot" style={{ background: c.css }} /> {c.name.toLowerCase()}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p>Un mot de couleur s’affiche, écrit dans une autre couleur. Touche la <strong>couleur dans laquelle il est écrit</strong>, pas le mot. Exemple : <span style={{ color: '#2563eb', fontWeight: 700 }}>ROUGE</span> → touche « bleu ». 30 secondes.</p>
          <button className="btn" onClick={() => { stats.current = { correct: 0, errors: 0, traps: 0, rtSum: 0 }; setHits(0); setLeft(DURATION); setDone(false); setFlash(''); setCard(pick()); setRunning(true) }}>
            {done ? 'Rejouer' : 'Démarrer'}
          </button>
        </>
      )}
    </div>
  )
}
