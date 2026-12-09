import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { FEATURES, tierAllows, type FeatureId, type Tier } from '../config/plans'
import { ROLE_LABELS, type AppState, type Booking, type Checkup, type GameResult, type Role, type SleepLog } from './types'

const STORAGE_KEY = 'parcours-esport:v1'

const DEFAULT_STATE: AppState = {
  role: 'joueur',
  tier: 'free',
  userName: 'Joueur',
  bookings: [],
  results: [],
  sleepLogs: [],
  hydration: {},
  checkups: [],
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const s: AppState = { ...DEFAULT_STATE, ...JSON.parse(raw) }
      // un rôle supprimé (ex. ancien rôle « pro ») revient au joueur
      return s.role in ROLE_LABELS ? s : { ...s, role: 'joueur' }
    }
  } catch {
    /* stockage indisponible : on repart de zéro */
  }
  return DEFAULT_STATE
}

const uid = () => Math.random().toString(36).slice(2, 10)
export const todayKey = () => new Date().toISOString().slice(0, 10)

interface Store extends AppState {
  setRole: (role: Role) => void
  setTier: (tier: Tier) => void
  setUserName: (name: string) => void
  addBooking: (b: Omit<Booking, 'id' | 'createdAt'>) => Booking
  cancelBooking: (id: string) => void
  addResult: (r: Omit<GameResult, 'id' | 'date'>) => void
  addSleepLog: (log: SleepLog) => void
  setHydration: (date: string, glasses: number) => void
  addCheckup: (scores: Checkup['scores']) => void
  hasFeature: (f: FeatureId) => boolean
  reset: () => void
  /** remplace toutes les données (import d'une sauvegarde) */
  importState: (s: AppState) => void
}

const Ctx = createContext<Store | null>(null)

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const patch = useCallback((fn: (s: AppState) => Partial<AppState>) => setState((s) => ({ ...s, ...fn(s) })), [])

  const store = useMemo<Store>(
    () => ({
      ...state,
      setRole: (role) => patch(() => ({ role })),
      setTier: (tier) => patch(() => ({ tier })),
      setUserName: (userName) => patch(() => ({ userName })),
      addBooking: (b) => {
        const booking: Booking = { ...b, id: uid(), createdAt: new Date().toISOString() }
        patch((s) => ({ bookings: [...s.bookings, booking] }))
        return booking
      },
      cancelBooking: (id) => patch((s) => ({ bookings: s.bookings.filter((b) => b.id !== id) })),
      addResult: (r) => patch((s) => ({ results: [...s.results, { ...r, id: uid(), date: new Date().toISOString() }] })),
      addSleepLog: (log) => patch((s) => ({ sleepLogs: [...s.sleepLogs.filter((l) => l.date !== log.date), log] })),
      setHydration: (date, glasses) => patch((s) => ({ hydration: { ...s.hydration, [date]: Math.max(0, glasses) } })),
      addCheckup: (scores) => patch((s) => ({ checkups: [...s.checkups, { date: new Date().toISOString(), scores }] })),
      hasFeature: (f) => tierAllows(state.tier, FEATURES[f].tier),
      reset: () => setState(DEFAULT_STATE),
      importState: (s) => setState({ ...DEFAULT_STATE, ...s }),
    }),
    [state, patch],
  )

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): Store {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore doit être utilisé dans AppStoreProvider')
  return s
}
