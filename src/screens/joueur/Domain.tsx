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
                  <h3 className="card-title">{g.title}</h3>
                  {!open && <Badge tone="warning"><Lock /> {PLANS.pro.label}</Badge>}
                </div>
                <p className="muted">{g.description}</p>
                {(last || doneToday.has(g.id)) && (
                  <div className="row-between">
                    <span className="small">{last && `Dernier : ${last.score} ${g.unit}`}</span>
                    {doneToday.has(g.id) && <Badge tone="success">Fait aujourd’hui</Badge>}
                  </div>
                )}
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
          <span className="link">Prendre RDV</span>
        </Card>
      )}
      <Card className="tip"><Lightbulb /> <span><strong>Conseil · </strong>{d.tip}</span></Card>
    </Page>
  )
}

/** Vue d'ensemble des 5 domaines. */
export function ExercisesHub() {
  const { results, hasFeature, checkups } = useStore()
  const today = todayKey()
  const last = checkups.at(-1)
  const prio = last && DOMAIN_ORDER.reduce((a, b) => (last.scores[b] < last.scores[a] ? b : a))

  return (
    <Page title="Programme" subtitle="5 domaines pour jouer mieux et plus longtemps.">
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
          const isPrio = id === prio
          return (
            <Card key={id} onClick={() => navigate(`/${id}`)} className={isPrio ? 'highlight accent' : ''}>
              <div className="row-between wrap">
                <h3 className="card-title nowrap"><DomainLabel domain={id} /></h3>
                {last && <Badge tone={isPrio ? 'warning' : last.scores[id] >= 75 ? 'success' : 'neutral'}>{isPrio ? 'À travailler · ' : 'Bilan '}{last.scores[id]}/100</Badge>}
              </div>
              <p className="muted">{d.subtitle}</p>
              <p className="small">{open} / {games.length} exercices débloqués · {doneCount ? `${doneCount} fait${doneCount > 1 ? 's' : ''} aujourd’hui` : 'aucun fait aujourd’hui'}</p>
            </Card>
          )
        })}
      </div>
    </Page>
  )
}
