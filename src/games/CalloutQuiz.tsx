import { Timer } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { GameProps } from './types'

interface Q {
  situation: string
  options: string[]
  answer: number
}

// Situations de Valorant (callouts courants des maps du pool compétitif).
const QUESTIONS: Q[] = [
  { situation: 'En défense sur Ascent, tu vois 2 attaquants arriver par A Main, dont un Jett à moitié vie.', options: ['« Attention A ! »', '« 2 A Main, Jett one-shot ! »', '« Ils sont là, ils sont là ! »', '« Je crois qu’il y a du monde A »'], answer: 1 },
  { situation: 'Ton IGL demande si Mid est libre. Ton drone de Sova n’y voit personne.', options: ['« Mid clear, drone utilisé »', '« Euh je sais pas »', '« Rien vu mais fais gaffe peut-être »', 'Ne rien dire'], answer: 0 },
  { situation: 'Tu viens de mourir en défense, ton équipe tient encore le site B.', options: ['Expliquer pourquoi tu es mort', '« Raze B Main, 40 HP, elle a plus de grenade »', 'Râler sur ton coéquipier', '« GG c’est perdu »'], answer: 1 },
  { situation: 'Il reste 30 s, ton équipe hésite entre exécuter A ou B.', options: ['Proposer de split Mid', 'Attendre que quelqu’un décide', '« On exécute B, smokes et flash, go dans 3 »', 'Se taire pour ne pas gêner'], answer: 2 },
  { situation: 'Tu as tes 4 000 crédits mais ton équipe est à 1 800 de moyenne.', options: ['« Je drop un Vandal, qui veut ? »', 'Acheter Operator pour toi seul', '« Moi je full buy »', 'Ne rien dire et acheter'], answer: 0 },
  { situation: 'Un coéquipier rate le defuse et coûte le round.', options: ['« Sérieux ?! »', '« Pas grave, prochain round on joue le retake groupés »', 'L’ignorer complètement', '« Encore toi… »'], answer: 1 },
  { situation: 'Clutch 1v2 : trois coéquipiers morts parlent en même temps.', options: ['Parler plus fort', '« Silence pour le clutch, juste les infos utiles »', 'Couper son micro', 'Attendre la fin du round'], answer: 1 },
  { situation: 'Tu entends des pas sur Haven côté C Long sans savoir combien.', options: ['« Un ennemi »', '« Au moins 1 C Long, peut-être plus »', '« Plein d’ennemis C »', 'Attendre d’en savoir plus'], answer: 1 },
  { situation: 'Ta Killjoy tient B seule face à 2 joueurs et demande un rotate.', options: ['« Je rotate, 5 s, je smoke le CT »', '« Débrouille-toi »', 'Rotate sans rien dire', '« Je peux pas »'], answer: 0 },
  { situation: 'Spike posée sur A, tu es le dernier en vie avec 20 s.', options: ['« Je joue le defuse, je fake d’abord »', 'Sauver ton arme sans prévenir', '« Je sais pas quoi faire »', 'Rester muet'], answer: 0 },
  { situation: 'Fin de match, défaite 11-13 en overtime.', options: ['Pointer les erreurs des autres', 'Quitter le vocal', '« Bien joué, on revoit la VOD demain à tête reposée »', '« On est nuls »'], answer: 2 },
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
  // temps de réponse cumulé (s) et situations sans réponse, pour l'analyse
  const timing = useRef({ total: 0, answered: 0, timeouts: 0, shownAt: 0 })

  useEffect(() => {
    if (!started || done || picked !== null) return
    if (t <= 0) {
      timing.current.timeouts++
      setPicked(-1)
      return
    }
    const id = window.setTimeout(() => setT((x) => x - 1), 1000)
    return () => window.clearTimeout(id)
  }, [t, started, done, picked])

  const choose = (k: number) => {
    if (picked !== null) return
    setPicked(k)
    timing.current.total += (performance.now() - timing.current.shownAt) / 1000
    timing.current.answered++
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
    timing.current.shownAt = performance.now()
    const { total, answered, timeouts } = timing.current
    if (ni >= COUNT) onFinish(score, `${correct}/${COUNT} bonnes annonces`, { correct, timeouts, avgTime: answered ? Math.round((total / answered) * 10) / 10 : PER_QUESTION })
  }

  if (!started)
    return (
      <div className="game">
        <p>Une situation de jeu s’affiche. Choisis vite ce que tu dirais en vocal : l’annonce la plus claire et la plus utile.</p>
        <button className="btn" onClick={() => { timing.current = { total: 0, answered: 0, timeouts: 0, shownAt: performance.now() }; setStarted(true) }}>Commencer</button>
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
        <span><Timer /> {t} s</span>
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
