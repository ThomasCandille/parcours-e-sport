import { useState } from 'react'
import type { GameProps } from './types'

interface Scenario {
  title: string
  text: string
  options: { label: string; points: number; feedback: string }[]
}

const SCENARIOS: Scenario[] = [
  {
    title: 'Coéquipier en tilt',
    text: 'Après 3 défaites, un coéquipier s’énerve au vocal et accuse tout le monde.',
    options: [
      { label: 'Lui répondre sur le même ton', points: 0, feedback: 'L’escalade fait monter la tension de toute l’équipe.' },
      { label: 'Proposer une pause de 5 min et recentrer sur le prochain objectif', points: 3, feedback: 'Bonne réponse : on coupe la spirale et on redonne un cap.' },
      { label: 'Le mettre en sourdine', points: 1, feedback: 'Ça protège le groupe à court terme mais ne règle rien.' },
    ],
  },
  {
    title: 'Désaccord de stratégie',
    text: 'Ton capitaine choisit une stratégie avec laquelle tu n’es pas d’accord, en pleine partie.',
    options: [
      { label: 'Suivre l’appel et en parler au débrief', points: 3, feedback: 'Exactement : une décision suivie à 5 vaut mieux qu’une bonne idée à 2.' },
      { label: 'Faire ta propre stratégie', points: 0, feedback: 'L’équipe se retrouve désorganisée.' },
      { label: 'Contester immédiatement au vocal', points: 1, feedback: 'Le débat en plein jeu fait perdre du temps et de la clarté.' },
    ],
  },
  {
    title: 'Débrief après défaite',
    text: 'Le coach demande à chacun ce qui n’a pas marché.',
    options: [
      { label: 'Parler de tes propres erreurs d’abord', points: 3, feedback: 'Montrer l’exemple encourage les autres à faire de même.' },
      { label: 'Lister les erreurs des autres', points: 0, feedback: 'Les coéquipiers se ferment et le débrief devient un procès.' },
      { label: 'Dire que tout va bien', points: 1, feedback: 'Évite le conflit mais ne fait pas progresser.' },
    ],
  },
  {
    title: 'Nouveau joueur',
    text: 'Un remplaçant rejoint l’équipe pour un match et ne connaît pas vos annonces.',
    options: [
      { label: 'Le laisser se débrouiller', points: 0, feedback: 'Il risque de se sentir isolé et de mal jouer.' },
      { label: 'Faire un point de 5 min sur le vocabulaire commun', points: 3, feedback: 'Un langage partagé, c’est la base d’une bonne comm.' },
      { label: 'Lui demander de ne pas parler', points: 1, feedback: 'Simple, mais on perd ses informations.' },
    ],
  },
]

export default function ScenarioGame({ onFinish }: GameProps) {
  const [i, setI] = useState(0)
  const [total, setTotal] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const max = SCENARIOS.length * 3
  const done = i >= SCENARIOS.length

  if (done)
    return (
      <div className="game">
        <p className="big">{Math.round((total / max) * 100)} %</p>
        <p className="muted">Score de communication</p>
        <button className="btn" onClick={() => { setI(0); setTotal(0); setChoice(null) }}>Rejouer</button>
      </div>
    )

  const s = SCENARIOS[i]
  return (
    <div className="game">
      <p className="muted">Scénario {i + 1} / {SCENARIOS.length}</p>
      <div className="situation">
        <strong>{s.title}</strong>
        <p>{s.text}</p>
      </div>
      <div className="choices">
        {s.options.map((o, k) => (
          <button key={k} className={choice === k ? (o.points === 3 ? 'choice good' : 'choice bad') : 'choice'} disabled={choice !== null} onClick={() => { setChoice(k); setTotal((t) => t + o.points) }}>
            {o.label}
          </button>
        ))}
      </div>
      {choice !== null && (
        <>
          <p className="feedback-text">{s.options[choice].feedback}</p>
          <button
            className="btn"
            onClick={() => {
              const ni = i + 1
              setI(ni)
              setChoice(null)
              if (ni >= SCENARIOS.length) onFinish(Math.round((total / max) * 100), `${SCENARIOS.length} scénarios`)
            }}
          >
            Suivant
          </button>
        </>
      )}
    </div>
  )
}
