export interface TeamPlayer {
  id: string
  pseudo: string
  role: string
  sleepAvg: number
  reactionAvg: number
  commScore: number
  status: 'ok' | 'attention' | 'alerte'
  note: string
}

// Joueurs fictifs de l'équipe gérée par le coach.
export const TEAM_NAME = 'Team Nova'
export const TEAM_LEAGUE = 'Valorant · Premier, div. Contender'

export const TEAM: TeamPlayer[] = [
  { id: 't1', pseudo: 'Kaze', role: 'IGL · Contrôleur (Omen)', sleepAvg: 7.4, reactionAvg: 231, commScore: 88, status: 'ok', note: 'Bons appels en retake, à garder' },
  { id: 't2', pseudo: 'Ombre', role: 'Initiateur (Sova)', sleepAvg: 6.1, reactionAvg: 248, commScore: 90, status: 'attention', note: 'Sommeil en baisse depuis le split Premier' },
  { id: 't3', pseudo: 'Pixel', role: 'Duelliste (Jett)', sleepAvg: 7.9, reactionAvg: 207, commScore: 61, status: 'ok', note: 'Annonce trop tard après ses entry kills' },
  { id: 't4', pseudo: 'Rook', role: 'Sentinelle (Killjoy)', sleepAvg: 5.6, reactionAvg: 262, commScore: 74, status: 'alerte', note: 'Douleur au poignet droit après les scrims' },
  { id: 't5', pseudo: 'Lumi', role: 'Flex (Skye / Viper)', sleepAvg: 7.1, reactionAvg: 239, commScore: 79, status: 'ok', note: 'Remplaçante, à intégrer aux scrims' },
]
