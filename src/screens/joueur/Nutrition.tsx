import { Card, Locked, Page, Section } from '../../components/ui'
import { NUTRITION_GUIDES, PERSONAL_PLAN } from '../../data/content'
import { todayKey, useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'
import { GuideList } from './Health'

export function Nutrition() {
  const { hydration, setHydration } = useStore()
  const today = todayKey()
  const water = hydration[today] ?? 0

  return (
    <Page title="Nutrition" subtitle="Adaptée à ton rythme de compétition.">
      <Card title="Hydratation du jour">
        <div className="water">
          {Array.from({ length: 8 }, (_, i) => (
            <button key={i} className={i < water ? 'glass full' : 'glass'} aria-label={`${i + 1} verres`} onClick={() => setHydration(today, i + 1 === water ? i : i + 1)}>💧</button>
          ))}
        </div>
        <p className="muted">{water} / 8 verres{water >= 8 ? ' · objectif atteint ✓' : ''}</p>
      </Card>

      <Section title="Guides selon ton rythme"><GuideList guides={NUTRITION_GUIDES} /></Section>

      <Section title="Mon programme personnalisé">
        <Locked feature="nutrition.plan">
          <Card>
            <ul className="timeline">
              {PERSONAL_PLAN.map((m) => (
                <li key={m.time}><span className="muted">{m.time}</span> <strong>{m.meal}</strong><br /><span>{m.detail}</span></li>
              ))}
            </ul>
          </Card>
        </Locked>
      </Section>

      <Section title="Suivi par un nutritionniste">
        <Locked feature="nutrition.coach">
          <Card onClick={() => navigate('/sante/praticiens?s=Nutritionniste')}>
            <p>Un bilan mensuel inclus avec un nutritionniste partenaire.</p>
            <p className="muted">Réserver mon bilan →</p>
          </Card>
        </Locked>
      </Section>
    </Page>
  )
}
