import { Layout, NAV } from './components/Layout'
import { isDomain } from './config/domains'
import { AppStoreProvider, useStore } from './store/AppStore'
import { hashQuery, useRoute } from './store/router'
import { Directory, PractitionerDetail } from './screens/joueur/Booking'
import { CheckupScreen } from './screens/joueur/Checkup'
import { DomainScreen, ExercisesHub } from './screens/joueur/Domain'
import { GameScreen } from './screens/joueur/GameScreen'
import { Home } from './screens/joueur/Home'
import { RdvScreen } from './screens/joueur/Rdv'
import { Team, TeamPlanning } from './screens/manager/Team'
import { Profile } from './screens/Profile'

const MANAGER_ONLY = ['equipe', 'planning']

/** Écran pour un chemin ; null si la route est inconnue (ex. ancienne route enregistrée). */
function screenFor([section, a, b]: string[]) {
  if (isDomain(section)) return a ? <GameScreen key={a} id={a} backTo={a.startsWith('rococo-') ? '/' : `/${section}`} /> : <DomainScreen key={section} domain={section} />
  switch (section) {
    case 'accueil':
      return <Home />
    case 'exercices':
      return <ExercisesHub />
    case 'bilan':
      return <CheckupScreen />
    case 'rdv':
      if (a === 'praticiens') return <Directory initial={hashQuery().get('s') ?? undefined} includedOnly={hashQuery().get('inclus') === '1'} />
      if (a === 'praticien' && b) return <PractitionerDetail id={b} />
      return <RdvScreen />
    case 'equipe':
      return <Team />
    case 'planning':
      return <TeamPlanning />
    case 'profil':
      return <Profile />
    default:
      return null
  }
}

function Shell() {
  const path = useRoute()
  const { role } = useStore()
  // Équipe et Planning réservés au manager ; le manager n'a que ses écrans et le profil
  const allowed = (s: string) => (role === 'manager') === MANAGER_ONLY.includes(s) || s === 'profil'
  const found = path.length && allowed(path[0]) ? screenFor(path) : null
  const section = found ? path[0] : NAV[role][0].path
  return <Layout section={section}>{found ?? screenFor([section])}</Layout>
}

export default function App() {
  return (
    <AppStoreProvider>
      <Shell />
    </AppStoreProvider>
  )
}
