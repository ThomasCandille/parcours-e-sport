import type { ReactNode } from 'react'
import { PLANS } from '../config/plans'
import { useStore } from '../store/AppStore'
import { navigate } from '../store/router'
import { ROLE_LABELS, type Role } from '../store/types'

export interface NavItem {
  path: string
  label: string
  icon: string
}

export const NAV: Record<Role, NavItem[]> = {
  joueur: [
    { path: 'accueil', label: 'Accueil', icon: '⌂' },
    { path: 'sante', label: 'Santé', icon: '♥' },
    { path: 'nutrition', label: 'Nutrition', icon: '✿' },
    { path: 'communication', label: 'Comm.', icon: '◎' },
    { path: 'reflexes', label: 'Réflexes', icon: '⚡' },
  ],
  manager: [
    { path: 'equipe', label: 'Équipe', icon: '◉' },
    { path: 'planning', label: 'Planning', icon: '▦' },
    { path: 'profil', label: 'Licence', icon: '☰' },
  ],
  pro: [
    { path: 'agenda', label: 'Agenda', icon: '▦' },
    { path: 'patients', label: 'Patients', icon: '◉' },
    { path: 'profil', label: 'Cabinet', icon: '☰' },
  ],
}

export function Layout({ section, children }: { section: string; children: ReactNode }) {
  const { role, setRole, tier } = useStore()
  const items = NAV[role]

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => navigate(items[0].path)}>
          Parcours <span>E-sport</span>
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
          <button className="avatar" aria-label="Profil et abonnement" onClick={() => navigate('/profil')}>
            {PLANS[tier].label}
          </button>
        )}
      </header>
      <main className="content">{children}</main>
      <nav className="bottomnav" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
        {items.map((it) => (
          <button key={it.path} className={section === it.path ? 'nav-item active' : 'nav-item'} onClick={() => navigate(it.path)}>
            <span className="nav-icon" aria-hidden>
              {it.icon}
            </span>
            {it.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
