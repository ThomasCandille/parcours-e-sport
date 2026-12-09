import type { ReactNode } from 'react'
import { CalendarCheck, CalendarDays, ClipboardList, House, ShieldPlus, User, Users, type LucideIcon } from 'lucide-react'
import { DOMAIN_ORDER } from '../config/domains'
import { Logo } from './Logo'
import { PLANS } from '../config/plans'
import { useStore } from '../store/AppStore'
import { navigate } from '../store/router'
import { ROLE_LABELS, type Role } from '../store/types'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  /** autres sections qui activent cet onglet */
  match?: string[]
}

export const NAV: Record<Role, NavItem[]> = {
  joueur: [
    { path: 'accueil', label: 'Accueil', icon: House, match: ['bilan'] },
    { path: 'exercices', label: 'Programme', icon: CalendarCheck, match: DOMAIN_ORDER },
    { path: 'rdv', label: 'Praticiens', icon: ShieldPlus },
    { path: 'profil', label: 'Profil', icon: User },
  ],
  manager: [
    { path: 'equipe', label: 'Équipe', icon: Users },
    { path: 'planning', label: 'Planning', icon: CalendarDays },
    { path: 'profil', label: 'Pack équipe', icon: ClipboardList },
  ],
}

export function Layout({ section, children }: { section: string; children: ReactNode }) {
  const { role, setRole, tier } = useStore()
  const items = NAV[role]

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" aria-label="CLUTCH, accueil" onClick={() => navigate(items[0].path)}>
          <Logo size={30} />
          <span>Clutch</span>
        </button>
        <select
          className="role-select"
          aria-label="Changer de rôle"
          value={role}
          onChange={(e) => {
            const r = e.target.value as Role
            setRole(r)
            navigate(NAV[r][0].path)
          }}
        >
          {(Object.keys(ROLE_LABELS) as Role[]).map((r) => (
            <option key={r} value={r}>
              {ROLE_LABELS[r]}
            </option>
          ))}
        </select>
        {role === 'joueur' && (
          <button className={`avatar tier-${tier}`} aria-label={`Formule ${PLANS[tier].label}`} onClick={() => navigate('/profil')}>
            {PLANS[tier].label}
          </button>
        )}
      </header>
      <main className="content">{children}</main>
      <nav className="bottomnav" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
        {items.map((it) => (
          <button key={it.path} className={section === it.path || it.match?.includes(section) ? 'nav-item active' : 'nav-item'} onClick={() => navigate(it.path)}>
            <span className="nav-icon" aria-hidden>
              <it.icon />
            </span>
            {it.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
