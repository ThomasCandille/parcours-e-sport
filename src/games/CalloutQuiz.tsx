import { useEffect, useMemo, useState } from 'react'
import type { GameProps } from './types'

interface Q {
  situation: string
  options: string[]
  answer: number
}

// Situations génériques, indépendantes d'un jeu précis.
const QUESTIONS: Q[] = [
  { situation: 'Tu vois 2 adversaires arriver par la gauche, l’un est blessé.', options: ['« Attention ! »', '« 2 gauche, un low ! »', '« Ils sont là, ils sont là ! »', '« Je crois qu’il y a du monde »'], answer: 1 },
  { situation: 'Ton coéquipier demande si la zone centrale est libre. Tu n’y vois personne.', options: ['« Mid clear »', '« Euh je sais pas »', '« Rien vu mais fais gaffe peut-être »', 'Ne rien dire'], answer: 0 },
  { situation: 'Tu viens d’être éliminé, ton équipe est encore en jeu.', options: ['Expliquer pourquoi tu es mort', '« Il est à droite, 30 % de vie, il recharge »', 'Râler sur ton coéquipier', '« GG c’est perdu »'], answer: 1 },
  { situation: 'Ton équipe hésite entre deux plans, le temps presse.', options: ['Proposer un 3e plan', 'Attendre que quelqu’un décide', '« On part sur le plan A, go dans 3 »', 'Se taire pour ne pas gêner'], answer: 2 },
  { situation: 'Tu n’as plus de ressources (munitions, soins…).', options: ['« Je suis vide, je recule, couvrez-moi »', 'Ne rien dire et continuer', '« J’ai plus rien »', '« Quelqu’un a un truc ? »'], answer: 0 },
  { situation: 'Un coéquipier fait une erreur qui coûte la manche.', options: ['« Sérieux ?! »', '« Pas grave, prochaine on joue plus groupés »', 'L’ignorer complètement', '« Encore toi… »'], answer: 1 },
  { situation: 'Trois personnes parlent en même temps pendant l’action.', options: ['Parler plus fort', '« Stop, seul le shotcaller parle »', 'Couper son micro', 'Attendre la fin de la manche'], answer: 1 },
  { situation: 'Tu repères un adversaire mais ne sais pas son nombre exact.', options: ['« Un ennemi »', '« Au moins 1 à droite, peut-être plus »', '« Plein d’ennemis à droite »', 'Attendre d’en savoir plus'], answer: 1 },
  { situation: 'Ton coéquipier est seul face à 2 adversaires et te demande de l’aide.', options: ['« J’arrive dans 5 s, tiens »', '« Débrouille-toi »', 'Y aller sans rien dire', '« Je peux pas »'], answer: 0 },
  { situation: 'Fin de partie, défaite serrée.', options: ['Pointer les erreurs des autres', 'Quitter le vocal', '« Bien joué, on débrief demain à tête reposée »', '« On est nuls »'], answer: 2 },
]

const PER_QUESTION = 7
const COUNT = 6

export default function CalloutQuiz({ onFinish }: GameProps) {
  const deck = useMemo(() => [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, COUNT), [])
  const [started, setStarted] = useState(false)
  const [i, setI] = useState(0)
  const [t, setT] = useState(PER_QUESTION)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const done = i >= COUNT

  useEffect(() => {
    if (!started || done || picked !== null) return
    if (t <= 0) {
      setPicked(-1)
      return
    }
    const id = window.setTimeout(() => setT((x) => x - 1), 1000)
    return () => window.clearTimeout(id)
  }, [t, started, done, picked])

  const choose = (k: number) => {
    if (picked !== null) return
    setPicked(k)
    if (k === deck[i].answer) {
      setScore((s) => s + 100 + t * 10)
      setCorrect((c) => c + 1)
    }
  }

  const next = () => {
    const ni = i + 1
    setI(ni)
    setPicked(null)
    setT(PER_QUESTION)
    if (ni >= COUNT) onFinish(score, `${correct}/${COUNT} bonnes annonces`)
  }

  if (!started)
    return (
      <div className="game">
        <p>Une situation de jeu s’affiche : choisis l’annonce la plus claire et utile, le plus vite possible.</p>
        <button className="btn" onClick={() => setStarted(true)}>Commencer</button>
      </div>
    )

  if (done)
    return (
      <div className="game">
        <p className="big">{score} pts</p>
        <p className="muted">{correct} / {COUNT} bonnes annonces</p>
        <button className="btn" onClick={() => { setI(0); setScore(0); setCorrect(0); setT(PER_QUESTION); setStarted(false) }}>Rejouer</button>
      </div>
    )

  const q = deck[i]
  return (
    <div className="game">
      <div className="game-hud">
        <span>{i + 1} / {COUNT}</span>
        <span>⏱ {t} s</span>
        <span>{score} pts</span>
      </div>
      <div className="situation">{q.situation}</div>
      <div className="choices">
        {q.options.map((o, k) => {
          let cls = 'choice'
          if (picked !== null && k === q.answer) cls += ' good'
          else if (picked === k) cls += ' bad'
          return (
            <button key={k} className={cls} onClick={() => choose(k)} disabled={picked !== null}>
              {o}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <button className="btn" onClick={next}>
          {picked === -1 ? 'Temps écoulé. ' : ''}Suivant
        </button>
      )}
    </div>
  )
}
