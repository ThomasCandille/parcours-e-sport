/**
 * Analyse des résultats des mini-jeux : niveau, explications et conseils pour la dernière partie,
 * puis tendance sur l'historique. Les seuils sont des repères indicatifs pour le prototype.
 */
import type { GameResult } from '../store/types'

export type Tone = 'success' | 'primary' | 'warning' | 'danger'

export interface ResultSection {
  title: string
  text: string
}

export interface Insight {
  level: string
  tone: Tone
  /** une section par résultat : titre court + explication */
  sections: ResultSection[]
  tips: string[]
}

/** Contexte hors jeu utile à l'explication (ex. sommeil de la nuit passée). */
export interface AnalysisContext {
  sleepLastNight?: number
}

const LEVELS: [string, Tone][] = [
  ['Excellent', 'success'],
  ['Bon', 'primary'],
  ['Moyen', 'warning'],
  ['À travailler', 'danger'],
]

/** Index du niveau (0 = excellent … 3 = à travailler) selon trois seuils, du meilleur au moins bon. */
export function band(value: number, limits: [number, number, number], higherIsBetter = true): number {
  const i = limits.findIndex((l) => (higherIsBetter ? value >= l : value <= l))
  return i === -1 ? 3 : i
}

const fmt = (n: number, d = 0) => n.toLocaleString('fr-FR', { maximumFractionDigits: d })

type Maybe<T> = T | false | undefined

/** Assemble les sections [titre, texte] ; les morceaux de texte vides sont ignorés. */
/** « 1 erreur », « 3 bonnes annonces » : accorde chaque mot au nombre. */
export const plural = (n: number, words: string) => `${n} ${words.split(' ').map((w) => (n > 1 ? `${w}s` : w)).join(' ')}`

function insight(i: number, sections: Maybe<[string, ...Maybe<string>[]]>[], tips: Maybe<string>[]): Insight {
  return {
    level: LEVELS[i][0],
    tone: LEVELS[i][1],
    sections: sections.filter((x) => !!x).map(([title, ...parts]) => ({ title, text: parts.filter(Boolean).join(' ') })),
    tips: tips.filter(Boolean) as string[],
  }
}

function sleepSection(ctx: AnalysisContext): Maybe<[string, string]> {
  const h = ctx.sleepLastNight
  if (h === undefined) return false
  return [
    'Ton sommeil',
    h < 7
      ? `Tu as noté ${fmt(h, 1)} h de sommeil cette nuit. Avec moins de 7 h, on est plus lent et moins concentré.`
      : `Tu as noté ${fmt(h, 1)} h de sommeil cette nuit. C’est bien pour tes réflexes.`,
  ]
}

type Analyzer = (r: GameResult, ctx: AnalysisContext) => Insight

export const ANALYZERS: Record<string, Analyzer> = {
  reaction: (r, ctx) => {
    const s = r.stats ?? {}
    const i = band(r.score, [220, 270, 330], false)
    return insight(
      i,
      [
        [
          'Ton temps',
          `${r.score} ms en moyenne sur 5 essais.`,
          [
            'Plus rapide que la plupart des joueurs. Tu es prêt pour les duels.',
            'Bon temps, comme un joueur de FPS qui s’entraîne.',
            'Temps correct. Mais face à un ennemi qui sort vite (un Jett qui dash), tu risques de perdre le duel.',
            'Temps lent. Souvent, c’est la fatigue, un manque d’échauffement ou la tête ailleurs.',
          ][i],
          'Sur téléphone, l’écran ajoute un petit retard, c’est normal.',
        ],
        s.spread !== undefined && [
          'Régularité',
          s.spread > 120
            ? `Gros écart entre ton meilleur essai (${s.best} ms) et ton pire (${s.worst} ms) : ta concentration change d’un essai à l’autre.`
            : `Tes essais se ressemblent (écart de ${s.spread} ms) : tu restes concentré.`,
        ],
        !!s.early && ['Départs trop tôt', `${s.early} fois tu as touché avant le vert : tu as essayé de deviner au lieu d’attendre. En jeu, c’est tirer sur un bruit avant de voir l’ennemi.`],
        sleepSection(ctx),
      ],
      [
        !!s.early && 'Garde le doigt prêt, mais attends de voir le vert. Comme en jeu : on tire quand on voit l’ennemi.',
        (s.spread ?? 0) > 120 && 'Fais l’exercice au calme, au début de ta session, après l’échauffement des mains.',
        i >= 2 && 'Fais 3 petites séries dans la journée. Tu progresses en jouant souvent, pas en jouant longtemps.',
        i <= 1 && 'Ton temps est bon. Essaie maintenant Précision ou Vert ou rouge.',
      ],
    )
  },

  aim: (r) => {
    const s = r.stats ?? {}
    const i = band(r.score, [28, 20, 13])
    const acc = s.acc
    return insight(
      i,
      [
        ['Cibles touchées', `${r.score} cibles en 20 secondes.`, 'Les cibles deviennent plus petites à chaque touche : la fin est plus dure.'],
        acc !== undefined && [
          'Précision',
          `${acc} % de tes clics ont touché une cible.`,
          acc < 70
            ? 'Tu cliques souvent à côté : tu vas trop vite. En jeu, c’est vider un chargeur de Vandal sans toucher.'
            : acc >= 90 && i >= 2
              ? 'Très précis, mais peu de cibles : tu prends trop ton temps entre deux cibles.'
              : 'Tu vas vite et tu touches bien : bon équilibre.',
        ],
      ],
      [
        acc !== undefined && acc < 70 && 'Ralentis un peu : touche d’abord, la vitesse viendra ensuite.',
        acc !== undefined && acc >= 90 && i >= 2 && 'Dès que tu cliques, regarde tout de suite la cible suivante.',
        'Dans Valorant, ajoute 10 min de Range (bots en difficile) ou de deathmatch.',
      ],
    )
  },

  gonogo: (r, ctx) => {
    const s = r.stats ?? {}
    const i = band(r.score, [95, 85, 70])
    const com = s.commission ?? 0
    const om = s.omission ?? 0
    return insight(
      i,
      [
        ['Bonnes réponses', `${r.score} % sur 25 cercles.`, r.stats && com + om === 0 && 'Aucune erreur : rapide et sans faute.'],
        com > 0 && ['Clics sur le rouge', `${com} fois tu as touché le rouge : tu es allé trop vite. En jeu, c’est tirer par réflexe sur un allié qui sort d’une smoke.`],
        om > 0 && ['Verts ratés', `${om} fois tu as raté le vert : tu as hésité ou tu as décroché. En jeu, c’est l’ennemi qui passe sans que tu tires.`],
        s.rt !== undefined && s.rt > 0 && [
          'Vitesse',
          `Sur les verts, tu touches en ${s.rt} ms en moyenne.`,
          com > om && 'Tu vas vite, mais tu te trompes plus.',
          om > com && 'Tu es prudent, mais un peu lent.',
        ],
        sleepSection(ctx),
      ],
      [
        com > om && 'Prends une fraction de seconde pour voir la couleur. Mieux vaut zéro rouge, même un peu moins vite.',
        om > com && 'Sur le vert, fais confiance à ton réflexe : tu as le temps.',
        i <= 1 && 'Bien joué. Fais cet exercice avant tes matchs pour te mettre dans le jeu.',
      ],
    )
  },

  callouts: (r) => {
    const s = r.stats ?? {}
    const i = band(r.score, [800, 600, 400])
    return insight(
      i,
      [
        ['Score', s.correct !== undefined ? `${plural(s.correct, 'bonne annonce')} sur 6, pour ${r.score} pts.` : `${r.score} pts.`, 'Une bonne réponse rapporte 100 pts, plus 10 pts par seconde gagnée.'],
        (s.avgTime !== undefined || !!s.timeouts) && [
          'Temps de réponse',
          s.avgTime !== undefined && `Tu réponds en ${fmt(s.avgTime, 1)} s en moyenne${s.avgTime <= 3 ? ', c’est un bon rythme.' : '. Essaie de passer sous 3 s.'}`,
          !!s.timeouts && `${s.timeouts} fois tu n’as pas répondu à temps. En round, une info qui arrive après 7 s ne sert souvent plus à rien.`,
        ],
        s.correct !== undefined && s.correct < 5 && ['Tes annonces', 'Une bonne annonce dit toujours : qui, où, combien, et dans quel état.'],
      ],
      [
        s.correct !== undefined && s.correct < 5 && 'Fais des annonces de 4 mots maximum : « 2 A Main, Jett one-shot ».',
        !!s.timeouts && 'Mieux vaut une annonce pas parfaite tout de suite qu’une annonce parfaite trop tard.',
        'Apprends les noms des zones de chaque map, pour parler comme ton équipe.',
      ],
    )
  },

  memory: (r) => {
    const i = band(r.score, [8, 6, 4])
    return insight(
      i,
      [
        ['Ta mémoire', `Tu as retenu une suite de ${plural(r.score, 'annonce')}.`, 'En général, on retient entre 5 et 9 choses d’un coup. Au-delà, on oublie le début.'],
        i >= 2 && ['En match', 'C’est oublier des infos quand plusieurs coéquipiers parlent en même temps.'],
      ],
      [
        'Retiens les annonces par paquets de 2 ou 3 (« A, Mid » puis « Rotate, Push ») : c’est plus facile.',
        'Si tu es IGL : 3 infos maximum par annonce.',
      ],
    )
  },

  scenarios: (r) => {
    const s = r.stats ?? {}
    const i = band(r.score, [90, 70, 50])
    return insight(
      i,
      [
        ['Score', `${r.score} %.`, s.optimal !== undefined && `${plural(s.optimal, 'bonne réaction')} sur 4.`, 'Les meilleures réponses donnent un but commun à l’équipe, au lieu de chercher un coupable.'],
        !!s.bad && ['Réactions qui énervent', `${s.bad} fois tu as choisi une réaction qui fait monter la tension (répondre mal ou jouer seul).`],
        !!s.partial && ['Réactions qui ne règlent rien', `${s.partial} fois tu as évité la dispute, sans régler le problème.`],
      ],
      [
        !!s.bad && 'Avant de parler au vocal, demande-toi : est-ce que ça aide pour le prochain round ?',
        !!s.partial && 'Ne rien dire ne règle rien. Propose quelque chose : une pause, un plan, un débrief.',
        i >= 2 && 'Un psy du sport peut t’aider avec le tilt : va voir l’onglet Praticiens.',
      ],
    )
  },
}

ANALYZERS.stroop = (r, ctx) => {
  const s = r.stats ?? {}
  const i = band(r.score, [25, 18, 12])
  return insight(
    i,
    [
      ['Score', `${r.score} bonnes réponses en 30 s${s.errors !== undefined ? `, ${plural(s.errors, 'erreur')}` : ''}.`],
      [
        'Le piège',
        'Ton cerveau lit le mot plus vite qu’il ne voit la couleur. Il faut donc l’empêcher de lire.',
        s.traps ? `${s.traps} fois tu as touché le mot écrit au lieu de la couleur : tu as lu trop vite. En jeu, c’est se faire avoir par un faux bruit ou une fausse compétence.` : s.errors !== undefined && 'Tu ne t’es pas fait piéger par les mots.',
      ],
      s.rt !== undefined && s.rt > 0 && ['Vitesse', `Tu mets ${s.rt} ms en moyenne pour une bonne réponse.`],
      sleepSection(ctx),
    ],
    [
      !!s.traps && 'Regarde le mot sans le lire. Réponds à la première couleur que tu vois.',
      i <= 1 && 'Tu ne te fais pas piéger. Essaie maintenant Vert ou rouge.',
      i >= 2 && 'Fais cet exercice au début de ta session, quand tu es encore frais.',
    ],
  )
}

/** Analyse générique par famille d'exercice (routines guidées et quiz). */
export const KIND_ANALYZERS: Record<'routine' | 'quiz', Analyzer> = {
  routine: (r) => r.stats?.completed === 0 ? ({
    ...insight(
      0,
      [
        ['Exercice passé', `Arrêté après ${fmt((r.stats?.seconds ?? 0) / 60, 1)} min.`],
        ['Le plus important', 'Pas grave : même quelques minutes comptent. La prochaine fois, essaie d’aller jusqu’au bout.'],
      ],
      [],
    ),
    level: 'Passé',
  }) : ({
    ...insight(
      0,
      [
        ['Routine terminée', `${fmt((r.stats?.seconds ?? r.score * 60) / 60, 1)} min de prévention.`],
        ['Le plus important', 'Ici, pas de score à battre : ce qui compte, c’est d’en faire un peu chaque jour.'],
      ],
      ['Fais-la toujours au même moment (avant ta première ranked, entre deux maps…). Elle deviendra une habitude.'],
    ),
    level: 'Terminée',
  }),
  quiz: (r) => {
    const i = band(r.score, [100, 80, 60])
    return insight(
      i,
      [
        ['Score', `${r.score} % de bonnes réponses${r.stats?.total ? ` (${r.stats.correct}/${r.stats.total})` : ''}.`, i === 0 ? 'Sans faute : tu connais bien le sujet.' : 'Relis les explications des questions ratées : c’est là que tu apprends le plus.'],
      ],
      [i >= 2 && 'Refais le quiz demain : on retient mieux en répétant.', 'Mets une des réponses en pratique dès ta prochaine session.'],
    )
  },
}

export interface Trend {
  /** moyenne des 5 dernières parties */
  recentAvg: number
  /** progression en % entre les 5 dernières et les 5 précédentes (positif = mieux), null si pas assez de parties */
  progress: number | null
  /** coefficient de variation des 5 dernières parties en %, null si moins de 3 */
  variation: number | null
  /** écart en % entre la dernière partie et la moyenne de toutes les parties (positif = mieux) */
  lastVsAvg: number
  weekCount: number
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length

export function trend(history: GameResult[], higherIsBetter: boolean, now = Date.now()): Trend {
  const scores = history.map((r) => r.score)
  const recent = scores.slice(-5)
  const prev = scores.slice(-10, -5)
  const sign = higherIsBetter ? 1 : -1
  const recentAvg = mean(recent)
  const pct = (a: number, b: number) => (b === 0 ? 0 : Math.round(((a - b) / b) * 100 * sign))
  let variation: number | null = null
  if (recent.length >= 3 && recentAvg !== 0) {
    const sd = Math.sqrt(mean(recent.map((x) => (x - recentAvg) ** 2)))
    variation = Math.round((sd / Math.abs(recentAvg)) * 100)
  }
  return {
    recentAvg: Math.round(recentAvg),
    progress: prev.length >= 3 ? pct(recentAvg, mean(prev)) : null,
    variation,
    lastVsAvg: pct(scores[scores.length - 1], mean(scores)),
    weekCount: history.filter((r) => now - new Date(r.date).getTime() < 7 * 86400000).length,
  }
}

export function regularityLabel(variation: number): string {
  return variation < 10 ? 'Très régulier' : variation < 20 ? 'Assez régulier' : 'Irrégulier'
}
