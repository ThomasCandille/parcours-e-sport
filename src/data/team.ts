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

// Joueurs fictifs de l'équipe gérée par le gestionnaire.
export const TEAM_NAME = 'Team Nova (semi-pro)'

export const TEAM: TeamPlayer[] = [
  { id: 't1', pseudo: 'Kaze', role: 'Capitaine', sleepAvg: 7.4, reactionAvg: 231, commScore: 82, status: 'ok', note: 'RAS' },
  { id: 't2', pseudo: 'Ombre', role: 'Support', sleepAvg: 6.1, reactionAvg: 248, commScore: 90, status: 'attention', note: 'Sommeil en baisse cette semaine' },
  { id: 't3', pseudo: 'Pixel', role: 'Attaquant', sleepAvg: 7.9, reactionAvg: 214, commScore: 64, status: 'ok', note: 'Travailler les annonces' },
  { id: 't4', pseudo: 'Rook', role: 'Remplaçant', sleepAvg: 5.6, reactionAvg: 262, commScore: 71, status: 'alerte', note: 'Douleur au poignet signalée' },
]

export const MOCK_PATIENTS = [
  { name: 'Kaze', reason: 'Douleur cervicale', date: 'il y a 3 jours' },
  { name: 'Rook', reason: 'Poignet droit', date: 'il y a 1 semaine' },
  { name: 'Lumi', reason: 'Bilan postural', date: 'il y a 2 semaines' },
]
