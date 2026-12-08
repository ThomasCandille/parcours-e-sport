import type { Domain } from '../config/domains'
import type { Tier } from '../config/plans'

export type Role = 'joueur' | 'manager'

export const ROLE_LABELS: Record<Role, string> = {
  joueur: 'Joueur',
  manager: 'Coach',
}

export interface Booking {
  id: string
  practitionerId: string
  /** ISO date-time du rendez-vous */
  date: string
  mode: 'cabinet' | 'visio'
  reason: string
  patientName: string
  createdAt: string
  /** RDV de prévention inclus dans la formule (20 min, visio, 0 €) */
  included?: boolean
}

export interface GameResult {
  id: string
  gameId: string
  score: number
  detail?: string
  /** mesures détaillées de la partie, utilisées par l'analyse (absentes sur les anciennes parties) */
  stats?: Record<string, number>
  date: string
}

export interface SleepLog {
  /** YYYY-MM-DD */
  date: string
  bedtime: string
  wake: string
  quality: number
}

/** Bilan : score de 0 (à travailler) à 100 (très bien) par domaine. */
export interface Checkup {
  date: string
  scores: Record<Domain, number>
}

export interface AppState {
  role: Role
  tier: Tier
  userName: string
  bookings: Booking[]
  results: GameResult[]
  sleepLogs: SleepLog[]
  /** verres d'eau par jour (YYYY-MM-DD) */
  hydration: Record<string, number>
  checkups: Checkup[]
}
