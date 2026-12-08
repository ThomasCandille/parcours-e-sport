import { Check, Droplet } from 'lucide-react'
import { Card, Locked, Section } from '../../components/ui'
import { NUTRITION_GUIDES, PERSONAL_PLAN } from '../../data/content'
import { todayKey, useStore } from '../../store/AppStore'
import { GuideList } from './Guides'

export function NutritionTools() {
  const { hydration, setHydration } = useStore()
  const today = todayKey()
  const water = hydration[today] ?? 0

  return (
    <>
      <Card title="Hydratation du jour">
        <div className="water">
          {Array.from({ length: 8 }, (_, i) => (
            <button key={i} className={i < water ? 'glass full' : 'glass'} aria-label={`${i + 1} verres`} onClick={() => setHydration(today, i + 1 === water ? i : i + 1)}><Droplet /></button>
          ))}
        </div>
        <p className="muted">{water} / 8 verres{water >= 8 && <> · objectif atteint <Check /></>}</p>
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

    </>
  )
}
