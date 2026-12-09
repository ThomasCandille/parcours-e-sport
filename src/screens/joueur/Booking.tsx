import { CircleCheck, Star } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import { Badge, Card, Empty, Page, Section } from '../../components/ui'
import { visitQuota } from '../../config/visits'
import { getPractitioner, isPartner, PRACTITIONERS, slotsFor, SPECIALTIES, type Specialty } from '../../data/practitioners'
import { useStore } from '../../store/AppStore'
import { navigate } from '../../store/router'

const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2)

const dayLabel = (d: Date) => d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' })
const fullDate = (iso: string) => new Date(iso).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

/** Quota de RDV inclus de l'utilisateur, à partir de ses réservations. */
export function useVisitQuota() {
  const { tier, bookings } = useStore()
  return visitQuota(tier, bookings.map((b) => ({ ...b, specialty: getPractitioner(b.practitionerId)?.specialty })))
}

export function Directory({ initial, includedOnly = false }: { initial?: string; includedOnly?: boolean }) {
  const quota = useVisitQuota()
  const [spec, setSpec] = useState<Specialty | 'all'>((SPECIALTIES as string[]).includes(initial ?? '') ? (initial as Specialty) : 'all')
  const [visioOnly, setVisioOnly] = useState(false)
  const [inclOnly, setInclOnly] = useState(includedOnly)
  const canUseIncluded = (p: (typeof PRACTITIONERS)[number]) => isPartner(p) && quota.available.includes(p.specialty)
  const [q, setQ] = useState('')
  const list = PRACTITIONERS.filter(
    (p) => (spec === 'all' || p.specialty === spec) && (!visioOnly || p.visio) && (!inclOnly || canUseIncluded(p)) && `${p.name} ${p.city} ${p.focus.join(' ')}`.toLowerCase().includes(q.toLowerCase()),
  )

  return (
    <Page title="Trouver un praticien" subtitle="Spécialistes sensibilisés au gaming" backTo="/rdv">
      <input className="search" placeholder="Nom, ville, besoin (poignet, stress…)" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips">
        <button className={spec === 'all' ? 'chip active' : 'chip'} onClick={() => setSpec('all')}>Tous</button>
        {SPECIALTIES.map((s) => (
          <button key={s} className={spec === s ? 'chip active' : 'chip'} onClick={() => setSpec(s)}>{s}</button>
        ))}
      </div>
      <label className="toggle"><input type="checkbox" checked={visioOnly} onChange={(e) => setVisioOnly(e.target.checked)} /> Téléconsultation possible</label>
      {quota.available.length > 0 && <label className="toggle"><input type="checkbox" checked={inclOnly} onChange={(e) => setInclOnly(e.target.checked)} /> Éligible à mon RDV inclus</label>}
      <div className="grid">
        {list.length === 0 && <Empty>Aucun praticien ne correspond.</Empty>}
        {list.map((p) => (
          <Card key={p.id} onClick={() => navigate(`/rdv/praticien/${p.id}`)}>
            <div className="person">
              <span className="initials" aria-hidden>{initials(p.name)}</span>
              <div>
                <div className="row-between">
                  <h3 className="card-title">{p.name}</h3>
                  <span className="muted small"><Star /> {p.rating.toFixed(1)}</span>
                </div>
                <p className="muted">{p.specialty} · {p.city}</p>
              </div>
            </div>
            <div className="chips small">
              {p.focus.slice(0, 2).map((f) => <Badge key={f}>{f}</Badge>)}
              {p.visio && <Badge tone="primary">Visio</Badge>}
              {canUseIncluded(p) && <Badge tone="success">RDV inclus</Badge>}
            </div>
          </Card>
        ))}
      </div>
    </Page>
  )
}

export function PractitionerDetail({ id }: { id: string }) {
  const p = getPractitioner(id)
  const { bookings, addBooking, userName } = useStore()
  const quota = useVisitQuota()
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i + 1); return d }), [])
  const [dayIdx, setDayIdx] = useState(0)
  const [slot, setSlot] = useState<string | null>(null)
  const [mode, setMode] = useState<'cabinet' | 'visio'>('cabinet')
  const [reason, setReason] = useState('')
  const [useIncluded, setUseIncluded] = useState(true)
  const [confirmed, setConfirmed] = useState<string | null>(null)

  if (!p) return <Page title="Praticien introuvable" backTo="/rdv/praticiens">{null}</Page>

  const day = days[dayIdx]
  const taken = new Set(bookings.filter((b) => b.practitionerId === p.id).map((b) => b.date))
  const slots = slotsFor(p.id, day).filter((s) => {
    const [h, m] = s.split(':').map(Number)
    const d = new Date(day); d.setHours(h, m)
    return !taken.has(d.toISOString())
  })
  const eligible = isPartner(p) && quota.available.includes(p.specialty)
  const included = eligible && useIncluded
  const onlyVisio = p.city === 'Visio uniquement' || included

  if (confirmed)
    return (
      <Page title={<>Rendez-vous confirmé <CircleCheck /></>} backTo="/rdv">
        <Card>
          <strong>{p.name}</strong>
          <p className="muted">{p.specialty}</p>
          <p>{fullDate(confirmed)}</p>
          {bookings.find((b) => b.date === confirmed && b.practitionerId === p.id)?.included && <Badge tone="success">RDV de prévention inclus · 20 min en visio</Badge>}
          <p className="muted">Un rappel te sera envoyé la veille (simulation).</p>
        </Card>
        <button className="btn btn-block" onClick={() => navigate('/rdv')}>Voir mes rendez-vous</button>
      </Page>
    )

  const book = () => {
    if (!slot) return
    const [h, m] = slot.split(':').map(Number)
    const d = new Date(day); d.setHours(h, m)
    const b = addBooking({ practitionerId: p.id, date: d.toISOString(), mode: onlyVisio ? 'visio' : mode, reason: reason || (included ? 'RDV de prévention' : 'Consultation'), patientName: userName, included })
    setConfirmed(b.date)
  }

  return (
    <Page title={p.name} subtitle={`${p.specialty} · ${p.city}`} backTo="/rdv/praticiens">
      <Card>
        <div className="person">
          <span className="initials" aria-hidden>{initials(p.name)}</span>
          <div><strong><Star /> {p.rating.toFixed(1)}</strong><span className="muted small"> / 5 · {p.city === 'Visio uniquement' ? 'Visio uniquement' : p.visio ? 'Cabinet et visio' : 'Au cabinet'}</span></div>
        </div>
        <p>{p.bio}</p>
        <div className="chips small">{p.focus.map((f) => <Badge key={f}>{f}</Badge>)}</div>
      </Card>

      {eligible ? (
        <Card className="highlight">
          <label className="toggle"><input type="checkbox" checked={useIncluded} onChange={(e) => setUseIncluded(e.target.checked)} /> Utiliser mon RDV de prévention inclus</label>
          <p className="muted small">{included ? '20 min en visio · 0 € : pris en charge par ta formule.' : `Consultation classique : ${p.price} €, payés directement au praticien.`}</p>
        </Card>
      ) : (
        <p className="muted small">Consultation : {p.price} €, payés directement au praticien.{isPartner(p) && quota.total === 0 ? ' Les formules Pro et Élite incluent des RDV de prévention en visio.' : ''}</p>
      )}

      <Section title="Choisir un créneau">
        <div className="chips scroll">
          {days.map((d, i) => (
            <button key={i} className={i === dayIdx ? 'chip active' : 'chip'} onClick={() => { setDayIdx(i); setSlot(null) }}>{dayLabel(d)}</button>
          ))}
        </div>
        {slots.length === 0 ? <Empty>Pas de disponibilité ce jour-là.</Empty> : (
          <div className="slots">
            {slots.map((s) => <button key={s} className={slot === s ? 'slot active' : 'slot'} onClick={() => setSlot(s)}>{s}</button>)}
          </div>
        )}
      </Section>

      {slot && (
        <Section title="Détails">
          {!onlyVisio && p.visio && (
            <div className="chips">
              <button className={mode === 'cabinet' ? 'chip active' : 'chip'} onClick={() => setMode('cabinet')}>Au cabinet</button>
              <button className={mode === 'visio' ? 'chip active' : 'chip'} onClick={() => setMode('visio')}>En visio</button>
            </div>
          )}
          <textarea placeholder="Motif (facultatif) : douleur au poignet, stress avant tournoi…" value={reason} onChange={(e) => setReason(e.target.value)} />
          <button className="btn btn-block" onClick={book}>Confirmer le {dayLabel(day)} à {slot}{included ? ' (inclus)' : ` · ${p.price} €`}</button>
        </Section>
      )}
    </Page>
  )
}

export function MyBookings() {
  const { bookings, cancelBooking } = useStore()
  if (bookings.length === 0) return <Empty>Aucun rendez-vous pour l’instant.</Empty>
  const now = new Date().toISOString()
  // À venir d'abord (le plus proche en haut), puis les passés (le plus récent en haut)
  const upcoming = bookings.filter((b) => b.date >= now).sort((a, b) => a.date.localeCompare(b.date))
  const past = bookings.filter((b) => b.date < now).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <div className="grid">
      {upcoming.length === 0 && <Empty>Aucun rendez-vous à venir.</Empty>}
      {[...upcoming, ...past].map((b, i) => {
        const p = getPractitioner(b.practitionerId)
        const past = b.date < now
        return (
          <Fragment key={b.id}>
          {i === upcoming.length && <p className="day-title">Passés</p>}
          <Card className={past ? 'past' : ''}>
            <div className="row-between">
              <strong>{p?.name}</strong>
              <Badge tone={past ? 'neutral' : 'success'}>{past ? 'Passé' : 'À venir'}</Badge>
            </div>
            <p className="muted">{p?.specialty} · {b.mode === 'visio' ? 'Visio' : 'Cabinet'}</p>
            {b.included ? <Badge tone="success">Inclus dans ta formule · 20 min</Badge> : <p className="small">{p?.price} € payés au praticien</p>}
            <p>{fullDate(b.date)}</p>
            <p className="muted small">Motif : {b.reason}</p>
            {!past && <button className="btn btn-small btn-ghost" onClick={() => cancelBooking(b.id)}>Annuler</button>}
          </Card>
          </Fragment>
        )
      })}
    </div>
  )
}
