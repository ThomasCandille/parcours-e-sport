import type { ComponentType } from 'react'
import type { FeatureId } from '../config/plans'
import AimGame from './AimGame'
import CalloutQuiz from './CalloutQuiz'
import GoNoGoGame from './GoNoGoGame'
import MemoryGame from './MemoryGame'
import ReactionGame from './ReactionGame'
import ScenarioGame from './ScenarioGame'
import type { GameProps } from './types'

export type GameCategory = 'reflexes' | 'communication'

export interface GameMeta {
  id: string
  category: GameCategory
  title: string
  description: string
  unit: string
  higherIsBetter: boolean
  feature?: FeatureId
  component: ComponentType<GameProps>
}

/** Ajouter un mini-jeu : créer son composant puis l'ajouter ici. */
export const GAMES: GameMeta[] = [
  { id: 'reaction', category: 'reflexes', title: 'Temps de réaction', description: 'Touche dès que l’écran passe au vert. 5 essais.', unit: 'ms', higherIsBetter: false, component: ReactionGame },
  { id: 'aim', category: 'reflexes', title: 'Précision', description: 'Touche un maximum de cibles en 20 secondes.', unit: 'cibles', higherIsBetter: true, component: AimGame },
  { id: 'gonogo', category: 'reflexes', title: 'Go / No-Go', description: 'Réagir vite, mais seulement au bon signal.', unit: '%', higherIsBetter: true, feature: 'game.gonogo', component: GoNoGoGame },
  { id: 'callouts', category: 'communication', title: 'Annonces rapides', description: 'Choisis l’annonce la plus claire face à une situation.', unit: 'pts', higherIsBetter: true, component: CalloutQuiz },
  { id: 'memory', category: 'communication', title: 'Mémoire des annonces', description: 'Retiens et reproduis une séquence d’annonces.', unit: 'annonces', higherIsBetter: true, feature: 'game.memory', component: MemoryGame },
  { id: 'scenarios', category: 'communication', title: 'Scénarios d’équipe', description: 'Tilt, désaccords, débrief : choisis la bonne attitude.', unit: '%', higherIsBetter: true, feature: 'game.scenarios', component: ScenarioGame },
]

export const getGame = (id: string) => GAMES.find((g) => g.id === id)
