export type Specialty = 'Kinésithérapeute' | 'Ostéopathe' | 'Psychologue du sport' | 'Diététicien' | 'Ophtalmologue'

export const SPECIALTIES: Specialty[] = [
  'Kinésithérapeute',
  'Ostéopathe',
  'Psychologue du sport',
  'Diététicien',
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
  { id: 'p1', name: 'Camille Morel', specialty: 'Kinésithérapeute', city: 'Paris 11e', price: 55, visio: false, rating: 4.9, focus: ['Poignet et canal carpien', 'Posture en FPS', 'Cervicales'], bio: 'Suit des joueurs Valorant à faible sensibilité souris, sujets aux douleurs de poignet et d’épaule.' },
  { id: 'p2', name: 'Hugo Lefèvre', specialty: 'Ostéopathe', city: 'Lyon 3e', price: 65, visio: false, rating: 4.7, focus: ['Dos et lombaires', 'Tensions épaules', 'Préparation LAN'], bio: 'Accompagne des équipes Valorant Premier et Challengers avant et après les LAN.' },
  { id: 'p3', name: 'Inès Garnier', specialty: 'Psychologue du sport', city: 'Visio uniquement', price: 70, visio: true, rating: 5.0, focus: ['Clutch et pression', 'Tilt en ranked', 'Prévention du burn-out'], bio: 'Préparation mentale : rester lucide en 1v3 et gérer l’après-défaite.' },
  { id: 'p4', name: 'Thomas Roux', specialty: 'Psychologue du sport', city: 'Bordeaux', price: 60, visio: true, rating: 4.6, focus: ['Cohésion d’équipe', 'Rôle d’IGL', 'Routine pré-match'], bio: 'Travaille avec des académies Valorant sur la dynamique de groupe et le shotcalling.' },
  { id: 'p5', name: 'Sarah Benali', specialty: 'Diététicien', city: 'Lille', price: 50, visio: true, rating: 4.8, focus: ['Jours de BO3', 'Hydratation', 'Caféine et énergisants'], bio: 'Plans alimentaires adaptés aux scrims du soir et aux week-ends de tournoi.' },
  { id: 'p6', name: 'Julien Faure', specialty: 'Ophtalmologue', city: 'Marseille', price: 45, visio: false, rating: 4.5, focus: ['Fatigue visuelle', 'Sécheresse oculaire', 'Écrans 240 Hz'], bio: 'Bilan visuel pour joueurs de FPS : acuité, contraste et fatigue en fin de session.' },
  { id: 'p7', name: 'Léa Dubois', specialty: 'Kinésithérapeute', city: 'Nantes', price: 50, visio: true, rating: 4.7, focus: ['Échauffement avant le Range', 'Tendinites', 'Renforcement'], bio: 'Programmes de prévention et de rééducation pour les joueurs de FPS.' },
  { id: 'p8', name: 'Marc Petit', specialty: 'Ostéopathe', city: 'Paris 15e', price: 70, visio: false, rating: 4.4, focus: ['Mâchoire et stress', 'Nuque', 'Sommeil'], bio: 'Approche globale du corps pour les joueurs qui enchaînent ranked et scrims.' },
]

/** Spécialités des RDV de prévention inclus dans les formules (20 min en visio). */
export const PREVENTION_SPECIALTIES: Specialty[] = ['Kinésithérapeute', 'Psychologue du sport', 'Diététicien']

/** Praticien partenaire : sensibilisé au gaming et disponible en visio pour les RDV de prévention. */
export const isPartner = (p: Practitioner) => p.visio && PREVENTION_SPECIALTIES.includes(p.specialty)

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
