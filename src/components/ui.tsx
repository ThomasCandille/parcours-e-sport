import type { ReactNode } from 'react'
import { ArrowLeft, Lock } from 'lucide-react'
import { DOMAINS, type Domain } from '../config/domains'
import { FEATURES, PLANS, type FeatureId } from '../config/plans'
import { useStore } from '../store/AppStore'
import { back, navigate } from '../store/router'

export function Page({ title, subtitle, backTo, action, children }: { title: ReactNode; subtitle?: string; backTo?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="page">
      <header className="page-header">
        {backTo && (
          <button className="icon-btn" aria-label="Retour" onClick={() => back(backTo)}>
            <ArrowLeft />
          </button>
        )}
        <div className="page-title">
          <h1>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}

export function Card({ title, children, onClick, className = '' }: { title?: ReactNode; children?: ReactNode; onClick?: () => void; className?: string }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag className={`card ${onClick ? 'card-clickable' : ''} ${className}`} onClick={onClick}>
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </Tag>
  )
}

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="section">
      <div className="section-head">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  )
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function Tabs<T extends string>({ value, options, onChange }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="tabs" role="tablist">
      {options.map((o) => (
        <button key={o.id} role="tab" aria-selected={value === o.id} className={value === o.id ? 'tab active' : 'tab'} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

/** Affiche le contenu si l'offre le permet, sinon un encart verrouillé. */
export function Locked({ feature, children }: { feature: FeatureId; children: ReactNode }) {
  const { hasFeature } = useStore()
  if (hasFeature(feature)) return <>{children}</>
  const f = FEATURES[feature]
  return (
    <div className="locked">
      <span className="locked-icon" aria-hidden>
        <Lock />
      </span>
      <div>
        <strong>{f.label}</strong>
        <p className="muted">Disponible avec la formule {PLANS[f.tier].label} · {PLANS[f.tier].price}</p>
      </div>
      <button className="btn btn-small" onClick={() => navigate('/profil')}>
        Voir les offres
      </button>
    </div>
  )
}

export function TierBadge({ feature }: { feature: FeatureId }) {
  const { hasFeature } = useStore()
  if (hasFeature(feature)) return null
  return <Badge tone="warning"><Lock /> {PLANS[FEATURES[feature].tier].label}</Badge>
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="empty">{children}</p>
}

/** Icône + nom d'un domaine. */
export function DomainLabel({ domain }: { domain: Domain }) {
  const { icon: Icon, label } = DOMAINS[domain]
  return <><Icon /> {label}</>
}
