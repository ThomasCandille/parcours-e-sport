import { Check, X } from 'lucide-react'
import { useState, type ComponentType } from 'react'
import type { GameProps } from './types'

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number
  /** explication affichée après la réponse */
  why: string
}

/** Crée un quiz avec explication après chaque réponse. Score = % de bonnes réponses. */
export function makeQuiz(questions: QuizQuestion[]): ComponentType<GameProps> {
  return function Quiz({ onFinish }: GameProps) {
    const [i, setI] = useState(-1)
    const [picked, setPicked] = useState<number | null>(null)
    const [correct, setCorrect] = useState(0)
    const done = i >= questions.length
    const pct = Math.round((correct / questions.length) * 100)

    if (i === -1 || done)
      return (
        <div className="game">
          {done ? (
            <>
              <p className="big">{pct} %</p>
              <p className="muted">{correct} / {questions.length} bonnes réponses</p>
            </>
          ) : (
            <p>{questions.length} questions. Une explication s’affiche après chaque réponse.</p>
          )}
          <button className="btn" onClick={() => { setI(0); setCorrect(0); setPicked(null) }}>{done ? 'Rejouer' : 'Commencer'}</button>
        </div>
      )

    const q = questions[i]
    const next = () => {
      const ni = i + 1
      setI(ni)
      setPicked(null)
      if (ni >= questions.length) onFinish(Math.round((correct / questions.length) * 100), `${correct}/${questions.length} bonnes réponses`, { correct, total: questions.length })
    }

    return (
      <div className="game">
        <p className="muted">Question {i + 1} / {questions.length}</p>
        <div className="situation">{q.q}</div>
        <div className="choices">
          {q.options.map((o, k) => (
            <button
              key={o}
              className={picked === null ? 'choice' : k === q.answer ? 'choice good' : picked === k ? 'choice bad' : 'choice'}
              disabled={picked !== null}
              onClick={() => { setPicked(k); if (k === q.answer) setCorrect((c) => c + 1) }}
            >
              {o}
            </button>
          ))}
        </div>
        {picked !== null && (
          <>
            <p className="feedback-text">{picked === q.answer ? <Check /> : <X />} {q.why}</p>
            <button className="btn" onClick={next}>Suivant</button>
          </>
        )}
      </div>
    )
  }
}
