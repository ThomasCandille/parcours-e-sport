/** Les 5 domaines d'exercices du parcours joueur. L'identifiant sert aussi de route (#/kine…). */
export type Domain = 'kine' | 'mental' | 'nutrition' | 'concentration' | 'communication'

export interface DomainInfo {
  label: string
  icon: string
  subtitle: string
  tip: string
}

export const DOMAIN_ORDER: Domain[] = ['kine', 'mental', 'nutrition', 'concentration', 'communication']

export const DOMAINS: Record<Domain, DomainInfo> = {
  kine: {
    label: 'Kiné',
    icon: '✋',
    subtitle: 'Mains, poignets, dos et nuque : prévenir les blessures.',
    tip: 'Fais l’échauffement des mains avant chaque session de ranked ou de scrims.',
  },
  mental: {
    label: 'Santé mentale',
    icon: '☯',
    subtitle: 'Stress, tilt, sommeil : garder la tête froide.',
    tip: 'Deux minutes de respiration avant un match valent mieux qu’une ranked d’échauffement de plus.',
  },
  nutrition: {
    label: 'Nutrition',
    icon: '✿',
    subtitle: 'Énergie stable et hydratation, selon ton rythme de compétition.',
    tip: 'Un verre d’eau à chaque fin de map : simple et efficace.',
  },
  concentration: {
    label: 'Concentration',
    icon: '⚡',
    subtitle: 'Réflexes, précision, attention et contrôle.',
    tip: 'Fais tes exercices en début de session, après l’échauffement des mains.',
  },
  communication: {
    label: 'Communication',
    icon: '◎',
    subtitle: 'Des annonces claires, courtes et utiles.',
    tip: 'Une bonne annonce : qui, où, combien, quel état. En moins de 3 secondes.',
  },
}

export const isDomain = (s: string | undefined): s is Domain => !!s && s in DOMAINS
