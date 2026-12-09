import { Apple, Brain, Hand, MessageCircle, Zap, type LucideIcon } from 'lucide-react'

/** Les 5 domaines d'exercices du parcours joueur. L'identifiant sert aussi de route (#/kine…). */
export type Domain = 'kine' | 'mental' | 'nutrition' | 'concentration' | 'communication'

export interface DomainInfo {
  label: string
  icon: LucideIcon
  subtitle: string
  tip: string
}

export const DOMAIN_ORDER: Domain[] = ['concentration', 'communication', 'mental', 'kine', 'nutrition']

export const DOMAINS: Record<Domain, DomainInfo> = {
  kine: {
    label: 'Kiné',
    icon: Hand,
    subtitle: 'Mains, poignets, dos et nuque : prévenir les blessures.',
    tip: 'Fais l’échauffement des mains avant chaque session de ranked ou de scrims.',
  },
  mental: {
    label: 'Santé mentale',
    icon: Brain,
    subtitle: 'Stress, tilt, sommeil : garder la tête froide.',
    tip: 'Deux minutes de respiration avant un match valent mieux qu’une ranked d’échauffement de plus.',
  },
  nutrition: {
    label: 'Nutrition',
    icon: Apple,
    subtitle: 'Énergie stable et hydratation, selon ton rythme de compétition.',
    tip: 'Un verre d’eau à chaque fin de map : simple et efficace.',
  },
  concentration: {
    label: 'Concentration',
    icon: Zap,
    subtitle: 'Réflexes, précision, attention et contrôle.',
    tip: 'Fais tes exercices en début de session, après l’échauffement des mains.',
  },
  communication: {
    label: 'Communication',
    icon: MessageCircle,
    subtitle: 'Des annonces claires, courtes et utiles.',
    tip: 'Une bonne annonce : qui, où, combien, quel état. En moins de 3 secondes.',
  },
}

export const isDomain = (s: string | undefined): s is Domain => !!s && s in DOMAINS
