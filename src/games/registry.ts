import type { ComponentType } from 'react'
import { DOMAIN_ORDER, type Domain } from '../config/domains'
import type { FeatureId } from '../config/plans'
import AimGame from './AimGame'
import CalloutQuiz from './CalloutQuiz'
import * as X from './exercises'
import GoNoGoGame from './GoNoGoGame'
import MemoryGame from './MemoryGame'
import { makeQuiz, type QuizQuestion } from './Quiz'
import ReactionGame from './ReactionGame'
import { ROCOCO_VIDEO, ROCOCO_PARTS, isRococo } from './rococo'
import { makeRoutine, type Step } from './Routine'
import ScenarioGame from './ScenarioGame'
import StroopGame from './StroopGame'
import type { GameProps } from './types'

export interface GameMeta {
  id: string
  domain: Domain
  title: string
  description: string
  unit: string
  higherIsBetter: boolean
  /** inclus dans la formule Découverte (1 exercice par domaine) */
  free?: boolean
  /** famille d'exercice, pour l'analyse générique */
  kind?: 'routine' | 'quiz'
  /** fonctionnalité qui verrouille l'exercice (déduite de `free`) */
  feature?: FeatureId
  component: ComponentType<GameProps>
}

const routine = (steps: Step[]) => ({ unit: 'min', higherIsBetter: true, kind: 'routine' as const, component: makeRoutine(steps) })
const quiz = (qs: QuizQuestion[]) => ({ unit: '%', higherIsBetter: true, kind: 'quiz' as const, component: makeQuiz(qs) })

/**
 * Ajouter un exercice : créer son composant (ou une routine / un quiz dans exercises.ts) puis l'ajouter ici.
 * Garder exactement un exercice `free: true` par domaine (formule Découverte).
 */
const LIST: Omit<GameMeta, 'feature'>[] = [
  // Kiné
  { id: 'warmup-hands', domain: 'kine', title: 'Échauffement des mains', description: 'Réveille tes mains et tes poignets avant de jouer. 2 min 30.', free: true, ...routine(X.HAND_WARMUP) },
  { id: 'neck-shoulders', domain: 'kine', title: 'Nuque et épaules', description: 'Détends le haut du dos après une longue session. 2 min 30.', ...routine(X.NECK_SHOULDERS) },
  { id: 'back-break', domain: 'kine', title: 'Pause active du dos', description: 'Lève-toi et bouge entre deux ranked. 2 min 30.', ...routine(X.BACK_BREAK) },
  { id: 'posture-check', domain: 'kine', title: 'Check posture', description: 'Vérifie que tu es bien installé, point par point. 1 min 10.', ...routine(X.POSTURE_CHECK) },
  { id: 'eyes', domain: 'kine', title: 'Repos des yeux 20-20-20', description: 'Repose tes yeux fatigués par l’écran. 1 min 15.', ...routine(X.EYES_202020) },
  // Santé mentale
  { id: 'coherence', domain: 'mental', title: 'Cohérence cardiaque', description: 'Respire lentement (5 s, 5 s) pour faire baisser le stress. 3 min.', free: true, ...routine(X.COHERENCE) },
  { id: 'box-breathing', domain: 'mental', title: 'Respiration carrée', description: 'Respire en 4 temps pour rester calme sous pression. 2 min.', ...routine(X.BOX_BREATHING) },
  { id: 'tilt-reset', domain: 'mental', title: 'Reset anti-tilt', description: '40 secondes pour te calmer et repartir après un mauvais round.', ...routine(X.TILT_RESET) },
  { id: 'prematch', domain: 'mental', title: 'Routine pré-match', description: 'Respire, imagine ton match et fixe-toi 3 objectifs. 2 min 10.', ...routine(X.PREMATCH) },
  { id: 'sleep-winddown', domain: 'mental', title: 'Préparer son sommeil', description: 'Une respiration pour t’endormir plus vite après avoir joué tard. 2 min 30.', ...routine(X.SLEEP_WINDDOWN) },
  // Nutrition
  { id: 'matchday-quiz', domain: 'nutrition', title: 'Quiz jour de match', description: 'Quoi manger et boire un jour de match.', free: true, ...quiz(X.MATCHDAY_QUIZ) },
  { id: 'caffeine-quiz', domain: 'nutrition', title: 'Quiz caféine et énergisants', description: 'Café, énergisants : ce qu’il faut savoir.', ...quiz(X.CAFFEINE_QUIZ) },
  // Concentration
  { id: 'reaction', domain: 'concentration', title: 'Temps de réaction', description: 'Touche dès que l’écran passe au vert. 5 essais.', unit: 'ms', higherIsBetter: false, free: true, component: ReactionGame },
  { id: 'aim', domain: 'concentration', title: 'Précision', description: 'Touche un maximum de cibles en 20 secondes, comme au Range.', unit: 'cibles', higherIsBetter: true, component: AimGame },
  { id: 'gonogo', domain: 'concentration', title: 'Vert ou rouge', description: 'Touche vite le vert, mais jamais le rouge.', unit: '%', higherIsBetter: true, component: GoNoGoGame },
  { id: 'stroop', domain: 'concentration', title: 'Couleurs pièges', description: 'Touche la couleur du mot, pas ce qui est écrit. 30 s.', unit: 'bonnes', higherIsBetter: true, component: StroopGame },
  // Communication
  { id: 'callouts', domain: 'communication', title: 'Annonces rapides', description: 'Une situation de round Valorant : choisis la meilleure annonce.', unit: 'pts', higherIsBetter: true, free: true, component: CalloutQuiz },
  { id: 'memory', domain: 'communication', title: 'Mémoire des annonces', description: 'Retiens une suite d’annonces, puis refais-la.', unit: 'annonces', higherIsBetter: true, component: MemoryGame },
  { id: 'scenarios', domain: 'communication', title: 'Scénarios d’équipe', description: 'Tilt, désaccord, débrief : choisis la bonne réaction.', unit: '%', higherIsBetter: true, component: ScenarioGame },
  { id: 'debrief-quiz', domain: 'communication', title: 'Quiz : parler après un match', description: 'Faire une remarque sans vexer, débriefer sans chercher un coupable.', ...quiz(X.DEBRIEF_QUIZ) },
]

export const GAMES: GameMeta[] = LIST.map((g) => ({ ...g, feature: g.free ? undefined : 'programs.full' }))

// Hors de GAMES : n'apparaissent ni dans les domaines ni dans le décompte des exercices
const ROCOCO_GAMES: GameMeta[] = ROCOCO_PARTS.map((p, i) => ({
  id: `rococo-${i + 1}`, domain: DOMAIN_ORDER[i], title: p.title, description: `Partie ${i + 1} / ${ROCOCO_PARTS.length} de la chorégraphie.`,
  ...routine(p.steps), component: makeRoutine(p.steps, { src: ROCOCO_VIDEO, start: p.start }),
}))

export const getGame = (id: string) => GAMES.find((g) => g.id === id) ?? ROCOCO_GAMES.find((g) => g.id === id)
export const gamesOf = (d: Domain) => GAMES.filter((g) => g.domain === d)

/** Programme du jour : 1 exercice par domaine, en commençant par la priorité du bilan.
 *  Fixe pour la journée (sinon l'exercice fait serait remplacé et jamais coché), et change chaque jour. */
export function dailyProgram(scores: Record<Domain, number> | undefined, hasFeature: (f: FeatureId) => boolean, day: string, userName = '') {
  if (isRococo(userName)) return ROCOCO_GAMES
  const dayNumber = Math.floor(Date.parse(day) / 86_400_000)
  const order = scores ? [...DOMAIN_ORDER].sort((a, b) => scores[a] - scores[b]) : DOMAIN_ORDER
  return order.map((d) => {
    const open = gamesOf(d).filter((g) => !g.feature || hasFeature(g.feature))
    return open[dayNumber % open.length]
  })
}
