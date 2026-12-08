/**
 * Formules et fonctionnalités verrouillées.
 * - PLANS : ce qui est affiché (prix, contenu) pour chaque formule.
 * - FEATURES : ce qui est verrouillé ; chaque fonctionnalité indique la formule minimale requise.
 * Les identifiants (free / pro / elite) restent stables pour les données déjà enregistrées.
 */
export type Tier = 'free' | 'pro' | 'elite'

export const TIER_ORDER: Tier[] = ['free', 'pro', 'elite']

export interface Plan {
  id: Tier
  label: string
  price: string
  pitch: string
  items: string[]
}

export const PLANS: Record<Tier, Plan> = {
  free: {
    id: 'free',
    label: 'Découverte',
    price: 'Gratuit',
    pitch: 'Fais ton bilan et découvre les 5 domaines.',
    items: ['Bilan initial', '1 exercice par domaine', 'Annuaire des praticiens'],
  },
  pro: {
    id: 'pro',
    label: 'Pro',
    price: '12,99 €/mois',
    pitch: 'Le programme complet pour progresser chaque jour.',
    items: ['Tous les exercices des 5 domaines', 'Bilan mensuel', '1 RDV de prévention en visio au choix à l’inscription', 'Historique et analyses complètes'],
  },
  elite: {
    id: 'elite',
    label: 'Élite',
    price: '44,99 €/mois',
    pitch: 'L’encadrement d’une structure pro, ajusté par des spécialistes.',
    items: ['Tout le Pro', 'Programmes ajustés par les spécialistes', '3 RDV de prévention par trimestre : kiné, psy et diététicien'],
  },
}

export const FEATURES = {
  'programs.full': { label: 'Programme complet : tous les exercices', tier: 'pro' },
  'checkup.monthly': { label: 'Bilan mensuel', tier: 'pro' },
  'history.full': { label: 'Historique complet des scores', tier: 'pro' },
  'sleep.analysis': { label: 'Analyse avancée du sommeil', tier: 'pro' },
  'nutrition.plan': { label: 'Programme nutritionnel personnalisé', tier: 'pro' },
  'programs.adjusted': { label: 'Programme ajusté par les spécialistes', tier: 'elite' },
} satisfies Record<string, { label: string; tier: Tier }>

export type FeatureId = keyof typeof FEATURES

export function tierAllows(current: Tier, required: Tier): boolean {
  return TIER_ORDER.indexOf(current) >= TIER_ORDER.indexOf(required)
}

/** Pack équipe, souscrit par le coach (pas de RDV inclus). */
export const TEAM_LICENSE = {
  label: 'Pack équipe',
  price: 'À partir de 69 €/mois (environ 10 € par joueur)',
  items: ['Jusqu’à 7 joueurs', 'Programmes complets pour chaque joueur', 'Exercices collectifs', 'Tableau de bord coach', 'Sans RDV inclus · personnalisation sur devis'],
}
