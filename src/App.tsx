import { Layout, NAV } from './components/Layout'
import { Page } from './components/ui'
import { AppStoreProvider, useStore } from './store/AppStore'
import { hashQuery, useRoute } from './store/router'
import { Directory, PractitionerDetail } from './screens/joueur/Booking'
import { GameScreen } from './screens/joueur/GameScreen'
import { Health } from './screens/joueur/Health'
import { Home } from './screens/joueur/Home'
import { Nutrition } from './screens/joueur/Nutrition'
import { TrainingHub } from './screens/joueur/TrainingHub'
import { Team, TeamPlanning } from './screens/manager/Team'
import { Agenda, Patients } from './screens/pro/Agenda'
import { Profile } from './screens/Profile'

function Screen({ path }: { path: string[] }) {
  const [section, a, b] = path
  switch (section) {
    case 'accueil':
      return <Home />
    case 'sante':
      if (a === 'praticiens') return <Directory initial={hashQuery().get('s') ?? undefined} />
      if (a === 'praticien' && b) return <PractitionerDetail id={b} />
      return <Health key={a ?? ''} sub={a} />
    case 'nutrition':
      return <Nutrition />
    case 'communication':
    case 'reflexes':
      return a ? <GameScreen key={a} id={a} backTo={`/${section}`} /> : <TrainingHub category={section} />
    case 'equipe':
      return <Team />
    case 'planning':
      return <TeamPlanning />
    case 'agenda':
      return <Agenda />
    case 'patients':
      return <Patients />
    case 'profil':
      return <Profile />
    default:
      return <Page title="Page introuvable">{null}</Page>
  }
}

function Shell() {
  const path = useRoute()
  const { role } = useStore()
  const fallback = NAV[role][0].path
  const resolved = path.length ? path : [fallback]
  return (
    <Layout section={resolved[0]}>
      <Screen path={resolved} />
    </Layout>
  )
}

export default function App() {
  return (
    <AppStoreProvider>
      <Shell />
    </AppStoreProvider>
  )
}
