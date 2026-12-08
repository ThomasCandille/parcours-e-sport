/** RDV de prévention inclus dans les formules (20 min en visio, payés 25 € au praticien par nous). */
import type { Specialty } from '../data/practitioners'
import type { Tier } from './plans'

const PREVENTION: Specialty[] = ['Kinésithérapeute', 'Psychologue du sport', 'Diététicien']

export interface IncludedVisit {
  included?: boolean
  /** ISO date-time du RDV */
  date: string
  specialty?: Specialty
}

export interface VisitQuota {
  total: number
  used: number
  /** spécialités encore réservables avec un RDV inclus */
  available: Specialty[]
  /** période sur laquelle le quota est compté */
  period: string
}

// shortcut: trimestre civil (janv.-mars…), pas glissant depuis l'inscription ; à revoir avec un vrai système d'abonnement.
export function quarterStart(now: Date): Date {
  return new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)
}

/**
 * Quota de RDV inclus selon la formule. Les RDV annulés sont supprimés des réservations, donc ils libèrent le quota.
 * - Découverte : aucun.
 * - Pro : 1 RDV au choix (kiné, psy ou diététicien), une seule fois.
 * - Élite : 1 kiné, 1 psy et 1 diététicien par trimestre.
 */
export function visitQuota(tier: Tier, bookings: IncludedVisit[], now = new Date()): VisitQuota {
  const included = bookings.filter((b) => b.included)
  if (tier === 'free') return { total: 0, used: 0, available: [], period: '' }
  if (tier === 'pro') {
    const used = Math.min(1, included.length)
    return { total: 1, used, available: used ? [] : PREVENTION, period: 'à l’inscription' }
  }
  const from = quarterStart(now)
  const to = new Date(from.getFullYear(), from.getMonth() + 3, 1)
  const thisQuarter = included.filter((b) => new Date(b.date) >= from && new Date(b.date) < to)
  const usedSpecs = new Set(thisQuarter.map((b) => b.specialty))
  return {
    total: 3,
    used: PREVENTION.filter((s) => usedSpecs.has(s)).length,
    available: PREVENTION.filter((s) => !usedSpecs.has(s)),
    period: 'ce trimestre',
  }
}
