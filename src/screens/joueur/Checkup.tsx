import { CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { Card, DomainLabel, Locked, Page, Section } from '../../components/ui'
import { DOMAIN_ORDER, DOMAINS, type Domain } from '../../config/domains'
import { dailyProgram } from '../../games/registry'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import type { Checkup } from '../../store/types'

/** 2 questions par domaine, réponse de 1 (pas du tout / jamais) à 5 (tout à fait / toujours) ; 5 = situation favorable. */
const QUESTIONS: { domain: Domain; q: string; reverse?: boolean }[] = [
  { domain: 'kine', q: 'As-tu des douleurs aux poignets, au dos ou à la nuque après avoir joué ?', reverse: true },
  { domain: 'kine', q: 'T’échauffes-tu les mains avant de jouer ?' },
  { domain: 'mental', q: 'Dors-tu au moins 7 h par nuit ?' },
  { domain: 'mental', q: 'Te sens-tu stressé ou en tilt pendant ou après tes matchs ?', reverse: true },
  { domain: 'nutrition', q: 'Bois-tu de l’eau régulièrement pendant tes sessions ?' },
  { domain: 'nutrition', q: 'Consommes-tu des boissons énergisantes ou des sodas en jouant ?', reverse: true },
  { domain: 'concentration', q: 'Arrives-tu à rester concentré sur une session de 3 h ?' },
  { domain: 'concentration', q: 'Fais-tu des erreurs d’inattention en fin de session ?', reverse: true },
  { domain: 'communication', q: 'Tes annonces sont-elles courtes et précises ?' },
  { domain: 'communication', q: 'Les tensions dans ton équipe durent-elles après un match ?', reverse: true },
]

const ANSWERS = ['Jamais', 'Rarement', 'Parfois', 'Souvent', 'Toujours']

export function scoreCheckup(answers: number[]): Checkup['scores'] {
  const scores = {} as Checkup['scores']
  for (const d of DOMAIN_ORDER) {
    const mine = QUESTIONS.map((q, i) => ({ q, a: answers[i] })).filter((x) => x.q.domain === d)
    const sum = mine.reduce((s, { q, a }) => s + (q.reverse ? 6 - a : a), 0)
    scores[d] = Math.round(((sum - mine.length) / (mine.length * 4)) * 100)
  }
  return scores
}

const weakest = (s: Checkup['scores']) => DOMAIN_ORDER.reduce((a, b) => (s[b] < s[a] ? b : a))

export function CheckupResult({ checkup, previous }: { checkup: Checkup; previous?: Checkup }) {
  const { hasFeature } = useStore()
  const prio = weakest(checkup.scores)
  // même exercice que celui du programme du jour pour ce domaine
  const first = dailyProgram(checkup.scores, hasFeature, todayKey()).find((g) => g.domain === prio)!
  return (
    <>
      <Card>
        {DOMAIN_ORDER.map((d) => {
          const v = checkup.scores[d]
          const delta = previous ? v - previous.scores[d] : 0
          return (
            <div key={d} className="score-line">
              <span><DomainLabel domain={d} /></span>
              <div className={v < 50 ? 'progress low' : 'progress'}><div style={{ width: `${Math.max(4, v)}%` }} /></div>
              <strong>{v}{delta !== 0 && <small className={delta > 0 ? 'up' : 'down'}> {delta > 0 ? '+' : ''}{delta}</small>}</strong>
            </div>
          )
        })}
      </Card>
      <Card className="highlight accent" onClick={() => navigate(`/${prio}/${first.id}`)}>
        <strong>Ta priorité : {DOMAINS[prio].label}</strong>
        <p className="muted">Commence par « {first.title} », puis fais un exercice de ce domaine chaque jour.</p>
        <span className="link">Commencer l’exercice</span>
      </Card>
    </>
  )
}

export function CheckupScreen() {
  const { checkups, addCheckup, hasFeature } = useStore()
  const [answers, setAnswers] = useState<number[]>([])
  const [retake, setRetake] = useState(false)
  const last = checkups.at(-1)
  const canRetake = hasFeature('checkup.monthly')

  if (last && !retake) {
    const next = new Date(last.date)
    next.setDate(next.getDate() + 30)
    return (
      <Page title="Mon bilan" subtitle={`${checkups.length === 1 ? 'Bilan initial' : 'Dernier bilan'} du ${new Date(last.date).toLocaleDateString('fr-FR')}`} backTo="/accueil">
        <CheckupResult checkup={last} previous={checkups.at(-2)} />
        <Section title="Bilan mensuel">
          <Locked feature="checkup.monthly">
            <Card>
              <p>Prochain bilan conseillé le <strong>{next.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</strong>.</p>
              <p className="muted">Refais le bilan chaque mois pour mesurer tes progrès domaine par domaine.</p>
              <button className="btn btn-small" onClick={() => { setAnswers([]); setRetake(true) }}>Refaire mon bilan</button>
            </Card>
          </Locked>
        </Section>
      </Page>
    )
  }

  const i = answers.length
  if (i >= QUESTIONS.length) {
    return (
      <Page title={<>Bilan terminé <CircleCheck /></>} backTo="/accueil">
        <CheckupResult checkup={{ date: '', scores: scoreCheckup(answers) }} previous={last} />
        <button className="btn btn-block" onClick={() => { addCheckup(scoreCheckup(answers)); setRetake(false) }}>Enregistrer mon bilan</button>
      </Page>
    )
  }

  const q = QUESTIONS[i]
  return (
    <Page title={last && canRetake ? 'Bilan mensuel' : 'Bilan initial'} subtitle={`Question ${i + 1} / ${QUESTIONS.length} · ${DOMAINS[q.domain].label}`} backTo="/accueil">
      <div className="progress"><div style={{ width: `${(i / QUESTIONS.length) * 100}%` }} /></div>
      <Card>
        <p className="situation">{q.q}</p>
        <div className="choices">
          {ANSWERS.map((a, k) => (
            <button key={a} className="choice" onClick={() => setAnswers([...answers, k + 1])}>{a}</button>
          ))}
        </div>
      </Card>
      {i > 0 && <button className="btn btn-ghost btn-block" onClick={() => setAnswers(answers.slice(0, -1))}>← Question précédente</button>}
    </Page>
  )
}
