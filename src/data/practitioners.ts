export type Specialty = 'Kinésithérapeute' | 'Ostéopathe' | 'Psychologue du sport' | 'Nutritionniste' | 'Ophtalmologue'

export const SPECIALTIES: Specialty[] = [
  'Kinésithérapeute',
  'Ostéopathe',
  'Psychologue du sport',
  'Nutritionniste',
  'Ophtalmologue',
]

export interface Practitioner {
  id: string
  name: string
  specialty: Specialty
  city: string
  price: number
  visio: boolean
  rating: number
  focus: string[]
  bio: string
}

// Données fictives pour le prototype.
export const PRACTITIONERS: Practitioner[] = [
  { id: 'p1', name: 'Camille Morel', specialty: 'Kinésithérapeute', city: 'Paris 11e', price: 55, visio: false, rating: 4.9, focus: ['Poignet et canal carpien', 'Posture assise', 'Cervicales'], bio: 'Spécialisée dans les troubles musculo-squelettiques liés aux longues sessions de jeu.' },
  { id: 'p2', name: 'Hugo Lefèvre', specialty: 'Ostéopathe', city: 'Lyon 3e', price: 65, visio: false, rating: 4.7, focus: ['Dos et lombaires', 'Tensions épaules', 'Préparation tournoi'], bio: 'Accompagne des joueurs semi-pro avant et après les compétitions.' },
  { id: 'p3', name: 'Inès Garnier', specialty: 'Psychologue du sport', city: 'Visio uniquement', price: 70, visio: true, rating: 5.0, focus: ['Gestion du stress', 'Tilt', 'Prévention du burn-out'], bio: 'Préparation mentale et gestion des émotions en compétition.' },
  { id: 'p4', name: 'Thomas Roux', specialty: 'Psychologue du sport', city: 'Bordeaux', price: 60, visio: true, rating: 4.6, focus: ['Cohésion d’équipe', 'Confiance en soi', 'Routine pré-match'], bio: 'Travaille avec des académies d’e-sport sur la dynamique de groupe.' },
  { id: 'p5', name: 'Sarah Benali', specialty: 'Nutritionniste', city: 'Lille', price: 50, visio: true, rating: 4.8, focus: ['Rythme de compétition', 'Hydratation', 'Caféine et énergisants'], bio: 'Plans alimentaires adaptés aux horaires décalés et aux LAN.' },
  { id: 'p6', name: 'Julien Faure', specialty: 'Ophtalmologue', city: 'Marseille', price: 45, visio: false, rating: 4.5, focus: ['Fatigue visuelle', 'Sécheresse oculaire', 'Lumière bleue'], bio: 'Bilan visuel complet pour les joueurs exposés aux écrans.' },
  { id: 'p7', name: 'Léa Dubois', specialty: 'Kinésithérapeute', city: 'Nantes', price: 50, visio: true, rating: 4.7, focus: ['Échauffement des mains', 'Tendinites', 'Renforcement'], bio: 'Programmes de prévention et rééducation pour les gamers.' },
  { id: 'p8', name: 'Marc Petit', specialty: 'Ostéopathe', city: 'Paris 15e', price: 70, visio: false, rating: 4.4, focus: ['Mâchoire et stress', 'Nuque', 'Sommeil'], bio: 'Approche globale du corps pour les joueurs à fort volume de jeu.' },
]

export function getPractitioner(id: string): Practitioner | undefined {
  return PRACTITIONERS.find((p) => p.id === id)
}

/** Créneaux fictifs mais stables pour un praticien et un jour donnés. */
export function slotsFor(practitionerId: string, day: Date): string[] {
  if (day.getDay() === 0) return []
  const seed = practitionerId.charCodeAt(1) + day.getDate() * 7 + day.getMonth()
  const hours = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00']
  return hours.filter((_, i) => (seed + i * 3) % 5 !== 0)
}
