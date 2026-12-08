import type { Tier } from '../config/plans'

export type Role = 'joueur' | 'manager' | 'pro'

export const ROLE_LABELS: Record<Role, string> = {
  joueur: 'Joueur',
  manager: 'Gestionnaire d’équipe',
  pro: 'Professionnel de santé',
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
}

export interface GameResult {
  id: string
  gameId: string
  score: number
  detail?: string
  date: string
}

export interface SleepLog {
  /** YYYY-MM-DD */
  date: string
  bedtime: string
  wake: string
  quality: number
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
}
