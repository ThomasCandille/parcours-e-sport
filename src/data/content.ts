export interface Guide {
  id: string
  title: string
  summary: string
  points: string[]
}

export const SLEEP_TIPS: Guide[] = [
  { id: 's1', title: 'Couper les écrans 45 min avant', summary: 'La lumière des écrans retarde l’endormissement.', points: ['Activer le filtre lumière chaude dès 21 h', 'Préférer la lecture ou les étirements', 'Pas de « dernière » ranked Valorant à minuit'] },
  { id: 's2', title: 'Garder des horaires réguliers', summary: 'Même pendant les semaines de matchs Premier.', points: ['Écart maximum d’1 h entre semaine et week-end', 'Lever à heure fixe, même après un match du soir', 'Sieste de 20 min maximum'] },
  { id: 's3', title: 'Récupérer après une LAN', summary: 'Retrouver son rythme en 2 à 3 jours après un tournoi Challengers.', points: ['Exposition à la lumière le matin', 'Éviter la caféine après 15 h', 'Se coucher 15 min plus tôt chaque soir'] },
]

export const POSTURE_TIPS: Guide[] = [
  { id: 'b1', title: 'Échauffement des mains (3 min)', summary: 'Avant le Range et les deathmatchs.', points: ['Rotation des poignets 10 fois', 'Ouvrir et fermer les mains 20 fois', 'Étirement des fléchisseurs 20 s'] },
  { id: 'b2', title: 'Pause active toutes les heures', summary: 'Prévenir les douleurs de dos et de nuque.', points: ['Se lever 5 min', 'Rotation des épaules', 'Regarder au loin 20 s (règle 20-20-20)'] },
]

export const NUTRITION_GUIDES: Guide[] = [
  { id: 'n1', title: 'Jour de match (BO3)', summary: 'Énergie stable sur 3 maps, pas de coup de barre.', points: ['Repas 3 h avant : féculents complets + protéines', 'Collation 1 h avant : banane, oléagineux', 'Entre deux maps : eau et une poignée de fruits secs'] },
  { id: 'n2', title: 'Jour de scrims', summary: 'Concentration sur 4 à 6 h de scrims.', points: ['Petit-déjeuner protéiné', 'Fruits et légumes à chaque repas', 'Une boisson caféinée maximum avant 15 h'] },
  { id: 'n3', title: 'Récupération', summary: 'Après une LAN ou un tournoi.', points: ['Repas riche en légumes et oméga-3', 'Hydratation renforcée', 'Éviter les plats ultra-transformés'] },
  { id: 'n4', title: 'Horaires décalés', summary: 'Sessions tardives ou décalage horaire.', points: ['Garder 3 repas à heures fixes', 'Dîner léger si session après 22 h', 'Pas de grignotage sucré la nuit'] },
]

export const PERSONAL_PLAN = [
  { time: '08:30', meal: 'Petit-déjeuner', detail: 'Flocons d’avoine, yaourt grec, fruits rouges' },
  { time: '12:30', meal: 'Déjeuner', detail: 'Riz complet, poulet, légumes verts' },
  { time: '16:30', meal: 'Collation', detail: 'Banane, amandes, eau' },
  { time: '20:00', meal: 'Dîner', detail: 'Saumon, patate douce, salade' },
]
