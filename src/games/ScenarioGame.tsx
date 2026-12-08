import { useRef, useState } from 'react'
import type { GameProps } from './types'

interface Scenario {
  title: string
  text: string
  options: { label: string; points: number; feedback: string }[]
}

const SCENARIOS: Scenario[] = [
  {
    title: 'Coéquipier en tilt',
    text: 'Score 3-9 sur Bind : votre duelliste s’énerve au vocal et accuse tout le monde.',
    options: [
      { label: 'Lui répondre sur le même ton', points: 0, feedback: 'Ça énerve encore plus tout le monde.' },
      { label: 'Proposer une pause de 5 min, puis un objectif simple pour la suite', points: 3, feedback: 'Bonne réponse : la pause calme le jeu, et l’équipe sait quoi faire ensuite.' },
      { label: 'Le mettre en sourdine', points: 1, feedback: 'Ça calme sur le moment, mais le problème reste.' },
    ],
  },
  {
    title: 'Désaccord de stratégie',
    text: 'Ton IGL appelle un force buy alors que tu aurais préféré un full eco.',
    options: [
      { label: 'Suivre l’appel et en parler au débrief', points: 3, feedback: 'Oui : un plan suivi par les 5 marche mieux qu’une bonne idée suivie par 2.' },
      { label: 'Garder tes crédits et jouer seul ton eco', points: 0, feedback: 'L’équipe ne joue plus ensemble.' },
      { label: 'Dire tout de suite au vocal que tu n’es pas d’accord', points: 1, feedback: 'Débattre en plein match fait perdre du temps et sème le doute.' },
    ],
  },
  {
    title: 'Débrief après défaite',
    text: 'En revoyant la VOD, le coach demande à chacun ce qui n’a pas marché.',
    options: [
      { label: 'Parler de tes propres erreurs d’abord', points: 3, feedback: 'Si tu commences par toi, les autres osent aussi parler de leurs erreurs.' },
      { label: 'Lister les erreurs des autres', points: 0, feedback: 'Les autres se braquent et plus personne n’écoute.' },
      { label: 'Dire que tout va bien', points: 1, feedback: 'Pas de dispute, mais personne ne progresse.' },
    ],
  },
  {
    title: 'Nouveau joueur',
    text: 'Un remplaçant joue un match avec vous. Il ne connaît pas vos annonces ni vos stratégies.',
    options: [
      { label: 'Le laisser se débrouiller', points: 0, feedback: 'Il risque de se sentir seul et de mal jouer.' },
      { label: 'Prendre 5 min pour lui expliquer vos annonces', points: 3, feedback: 'Parler le même langage, c’est la base pour bien communiquer.' },
      { label: 'Lui demander de ne pas parler', points: 1, feedback: 'C’est simple, mais l’équipe perd ses infos.' },
    ],
  },
]

export default function ScenarioGame({ onFinish }: GameProps) {
  const [i, setI] = useState(0)
  const [total, setTotal] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const max = SCENARIOS.length * 3
  const done = i >= SCENARIOS.length
  const picks = useRef({ optimal: 0, partial: 0, bad: 0 })

  if (done)
    return (
      <div className="game">
        <p className="big">{Math.round((total / max) * 100)} %</p>
        <p className="muted">Score de communication</p>
        <button className="btn" onClick={() => { setI(0); setTotal(0); setChoice(null); picks.current = { optimal: 0, partial: 0, bad: 0 } }}>Rejouer</button>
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
          <button key={k} className={choice === k ? (o.points === 3 ? 'choice good' : 'choice bad') : 'choice'} disabled={choice !== null} onClick={() => { setChoice(k); setTotal((t) => t + o.points); picks.current[o.points === 3 ? 'optimal' : o.points > 0 ? 'partial' : 'bad']++ }}>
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
              if (ni >= SCENARIOS.length) onFinish(Math.round((total / max) * 100), `${SCENARIOS.length} scénarios`, { ...picks.current })
            }}
          >
            Suivant
          </button>
        </>
      )}
    </div>
  )
}
