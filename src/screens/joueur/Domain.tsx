import { Check, Lightbulb, Lock } from 'lucide-react'
import { Badge, Card, DomainLabel, Page, Section } from '../../components/ui'
import { DOMAIN_ORDER, DOMAINS, type Domain } from '../../config/domains'
import { PLANS } from '../../config/plans'
import { POSTURE_TIPS } from '../../data/content'
import { gamesOf } from '../../games/registry'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { GuideList, SleepJournal } from './Guides'
import { NutritionTools } from './Nutrition'

/** Lien vers les RDV quand un spécialiste est pertinent pour le domaine. */
const SPECIALIST: Partial<Record<Domain, { text: string; s: string }>> = {
  kine: { text: 'Une douleur au poignet ou au dos ? Consulte un kiné sensibilisé au gaming.', s: 'Kinésithérapeute' },
  mental: { text: 'Stress, tilt qui dure, fatigue ? Parles-en à un psychologue du sport.', s: 'Psychologue du sport' },
  nutrition: { text: 'Besoin d’un plan adapté à tes horaires ? Vois un diététicien.', s: 'Diététicien' },
}

export function DomainScreen({ domain }: { domain: Domain }) {
  const { results, hasFeature } = useStore()
  const d = DOMAINS[domain]
  const games = gamesOf(domain)
  const today = todayKey()
  const doneToday = new Set(results.filter((r) => r.date.startsWith(today)).map((r) => r.gameId))
  const count = games.filter((g) => doneToday.has(g.id)).length
  const goal = Math.min(2, games.length)
  const spec = SPECIALIST[domain]

  return (
    <Page title={<DomainLabel domain={domain} />} subtitle={d.subtitle} backTo="/exercices">
      <Card className="highlight">
        <strong>Objectif du jour</strong>
        <p>{count >= goal ? <><Check /> Objectif atteint, bravo !</> : `${count} / ${goal} exercices réalisés aujourd’hui`}</p>
        <div className="progress"><div style={{ width: `${Math.min(100, (count / goal) * 100)}%` }} /></div>
      </Card>

      <Section title="Exercices">
        <div className="grid">
          {games.map((g) => {
            const open = !g.feature || hasFeature(g.feature)
            const last = results.filter((r) => r.gameId === g.id).at(-1)
            return (
              <Card key={g.id} onClick={() => navigate(`/${domain}/${g.id}`)} className={open ? '' : 'card-locked'}>
                <div className="row-between">
                  <h3 className="card-title">{doneToday.has(g.id) && <Check />} {g.title}</h3>
                  {!open && <Badge tone="warning"><Lock /> {PLANS.pro.label}</Badge>}
                </div>
                <p className="muted">{g.description}</p>
                {last && <p className="small">Dernier : {last.score} {g.unit}</p>}
              </Card>
            )
          })}
        </div>
      </Section>

      {domain === 'kine' && <Section title="Éviter les douleurs"><GuideList guides={POSTURE_TIPS} /></Section>}
      {domain === 'mental' && <SleepJournal />}
      {domain === 'nutrition' && <NutritionTools />}

      {spec && (
        <Card onClick={() => navigate(`/rdv/praticiens?s=${encodeURIComponent(spec.s)}`)}>
          <p>{spec.text}</p>
          <Badge tone="primary">Prendre RDV →</Badge>
        </Card>
      )}
      <p className="muted small"><Lightbulb /> {d.tip}</p>
    </Page>
  )
}

/** Vue d'ensemble des 5 domaines. */
export function ExercisesHub() {
  const { results, hasFeature, checkups } = useStore()
  const today = todayKey()
  const last = checkups.at(-1)

  return (
    <Page title="Exercices" subtitle="5 domaines pour jouer mieux et plus longtemps.">
      {!last && (
        <Card className="highlight" onClick={() => navigate('/bilan')}>
          <strong>Commence par ton bilan</strong>
          <p className="muted">2 minutes pour savoir quel domaine travailler en priorité.</p>
        </Card>
      )}
      <div className="grid">
        {DOMAIN_ORDER.map((id) => {
          const d = DOMAINS[id]
          const games = gamesOf(id)
          const open = games.filter((g) => !g.feature || hasFeature(g.feature)).length
          const done = new Set(results.filter((r) => r.date.startsWith(today)).map((r) => r.gameId))
          const doneCount = games.filter((g) => done.has(g.id)).length
          return (
            <Card key={id} onClick={() => navigate(`/${id}`)}>
              <div className="row-between">
                <h3 className="card-title"><DomainLabel domain={id} /></h3>
                {last && <Badge tone={last.scores[id] < 50 ? 'warning' : 'success'}>Bilan {last.scores[id]}/100</Badge>}
              </div>
              <p className="muted">{d.subtitle}</p>
              <p className="small">{open} / {games.length} exercices débloqués · {doneCount} fait(s) aujourd’hui</p>
            </Card>
          )
        })}
      </div>
    </Page>
  )
}
