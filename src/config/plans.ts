/**
 * Offres et fonctionnalités verrouillées.
 * Pour changer ce qui est inclus dans chaque offre, modifiez uniquement FEATURES :
 * chaque fonctionnalité indique l'offre minimale requise.
 */
export type Tier = 'free' | 'pro' | 'elite'

export const TIER_ORDER: Tier[] = ['free', 'pro', 'elite']

export interface Plan {
  id: Tier
  label: string
  price: string
  pitch: string
}

export const PLANS: Record<Tier, Plan> = {
  free: { id: 'free', label: 'Free', price: '0 €', pitch: 'Annuaire, prise de rendez-vous et contenus de base.' },
  pro: { id: 'pro', label: 'Pro', price: 'Prix à définir', pitch: 'Programmes personnalisés et exercices avancés.' },
  elite: { id: 'elite', label: 'Élite', price: 'Prix à définir', pitch: 'Tout Pro + scénarios de communication et suivi complet.' },
}

export const FEATURES = {
  'sleep.analysis': { label: 'Analyse avancée du sommeil', tier: 'pro' },
  'nutrition.plan': { label: 'Programme nutritionnel personnalisé', tier: 'pro' },
  'nutrition.coach': { label: 'Suivi par un nutritionniste', tier: 'elite' },
  'history.full': { label: 'Historique complet des scores', tier: 'pro' },
  'game.gonogo': { label: 'Exercice Go / No-Go', tier: 'pro' },
  'game.memory': { label: 'Mémoire des annonces', tier: 'pro' },
  'game.scenarios': { label: "Scénarios de communication d'équipe", tier: 'elite' },
} satisfies Record<string, { label: string; tier: Tier }>

export type FeatureId = keyof typeof FEATURES

export function tierAllows(current: Tier, required: Tier): boolean {
  return TIER_ORDER.indexOf(current) >= TIER_ORDER.indexOf(required)
}

/** Offres B2B affichées pour les praticiens et les structures (contenu indicatif). */
export const PRACTITIONER_PLAN = {
  label: 'Abonnement Praticien',
  price: 'Forfait mensuel à définir',
  items: ['Référencement dans l’annuaire', 'Agenda en ligne', 'Accès à une patientèle ciblée'],
}

export const TEAM_LICENSE = {
  label: 'Licence Structure',
  price: 'Tarif par joueur à définir',
  items: ['Comptes Pro pour tous les joueurs', 'Tableau de bord d’équipe', 'Suivi global santé et performance'],
}
