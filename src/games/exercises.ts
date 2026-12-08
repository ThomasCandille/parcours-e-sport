/** Contenu des exercices guidés (routines, respirations) et des quiz. Phrases courtes, mots simples. */
import type { QuizQuestion } from './Quiz'
import { breathing, type Step } from './Routine'

// --- Kiné ---
export const HAND_WARMUP: Step[] = [
  { label: 'Tourne les poignets', detail: 'Bras tendus devant toi. 10 tours dans un sens, 10 dans l’autre.', seconds: 30 },
  { label: 'Ouvre et ferme les mains', detail: 'Vite, en écartant bien les doigts.', seconds: 20 },
  { label: 'Étire l’intérieur du bras droit', detail: 'Bras droit tendu, paume vers l’avant. Avec l’autre main, tire doucement les doigts vers toi.', seconds: 20 },
  { label: 'Étire l’intérieur du bras gauche', detail: 'Pareil avec le bras gauche.', seconds: 20 },
  { label: 'Étire le dessus des avant-bras', detail: 'Bras tendu, poing fermé. Plie le poignet vers le bas.', seconds: 30 },
  { label: 'Pouces', detail: 'Fais des cercles avec chaque pouce, puis touche chaque doigt avec.', seconds: 20 },
  { label: 'Secoue les mains', detail: 'Relâche tout.', seconds: 10 },
]

export const NECK_SHOULDERS: Step[] = [
  { label: 'Monte les épaules', detail: 'Monte-les vers les oreilles, puis relâche d’un coup.', seconds: 20 },
  { label: 'Fais rouler les épaules', detail: '10 fois vers l’arrière, 10 fois vers l’avant.', seconds: 30 },
  { label: 'Penche la tête à droite', detail: 'Oreille vers l’épaule. Doucement, sans forcer.', seconds: 20 },
  { label: 'Penche la tête à gauche', seconds: 20 },
  { label: 'Recule le menton', detail: 'Dos droit, fais un « double menton ». Ça corrige la tête penchée vers l’écran.', seconds: 30 },
  { label: 'Ouvre la poitrine', detail: 'Attrape tes mains dans le dos et tire les épaules en arrière.', seconds: 30 },
]

export const BACK_BREAK: Step[] = [
  { label: 'Lève-toi', detail: 'Éloigne-toi du bureau.', seconds: 10 },
  { label: 'Penche-toi en arrière', detail: 'Mains sur les hanches, doucement.', seconds: 20 },
  { label: 'Penche-toi en avant', detail: 'Laisse pendre les bras vers le sol. Genoux un peu pliés.', seconds: 30 },
  { label: 'Tourne le haut du corps', detail: 'Lentement, à droite puis à gauche.', seconds: 30 },
  { label: 'Marche', detail: 'Va te chercher un verre d’eau.', seconds: 60 },
]

export const POSTURE_CHECK: Step[] = [
  { label: 'Pieds', detail: 'À plat par terre. Genoux pliés à angle droit.', seconds: 10 },
  { label: 'Dos', detail: 'Bien au fond du siège, le bas du dos appuyé.', seconds: 10 },
  { label: 'Écran', detail: 'Le haut de l’écran à hauteur des yeux, à un bras de distance.', seconds: 15 },
  { label: 'Épaules', detail: 'Relâchées. Coudes près du corps, pliés à angle droit.', seconds: 10 },
  { label: 'Poignet sur la souris', detail: 'Droit, dans le prolongement du bras. Pas plié vers le haut.', seconds: 15 },
  { label: 'Clavier', detail: 'Assez près pour ne pas tendre le bras.', seconds: 10 },
]

export const EYES_202020: Step[] = [
  { label: 'Regarde au loin', detail: 'Fixe un point à plus de 6 mètres (par la fenêtre, par exemple).', seconds: 20 },
  { label: 'Cligne des yeux', detail: 'Lentement, 10 fois.', seconds: 15 },
  { label: 'Ferme les yeux', detail: 'Pose tes mains dessus, sans appuyer.', seconds: 20 },
  { label: 'Regarde au loin', seconds: 20 },
]

// --- Santé mentale ---
export const COHERENCE = breathing(18, [5, 0, 5, 0])
export const BOX_BREATHING = breathing(8, [4, 4, 4, 4])

export const TILT_RESET: Step[] = [
  { label: 'Lâche la souris', detail: 'Pose les mains sur tes cuisses.', seconds: 5 },
  { label: 'Souffle longtemps', detail: 'Vide tout l’air, lentement.', seconds: 8, breath: 'out' },
  { label: 'Inspire', seconds: 4, breath: 'in' },
  { label: 'Souffle longtemps', seconds: 8, breath: 'out' },
  { label: 'Ton mot', detail: 'Dis-toi un mot pour repartir : « next », « calme »…', seconds: 5 },
  { label: 'Un seul objectif', detail: 'Choisis UNE chose à faire au prochain round. Ex. : jouer avec un coéquipier.', seconds: 10 },
]

export const PREMATCH: Step[] = [
  ...breathing(4, [4, 0, 6, 0]),
  { label: 'Imagine ton premier round', detail: 'Où tu te places, ce que tu fais avec tes compétences.', seconds: 30 },
  { label: 'Tes 3 objectifs', detail: 'Ex. : annoncer chaque kill, jouer avec un coéquipier, rester positif.', seconds: 30 },
  { label: 'Oublie le reste', detail: 'L’adversaire, la map, le ping : tu n’y peux rien. Laisse tomber.', seconds: 20 },
  { label: 'Prêt', detail: 'Serre le poing 3 secondes, puis relâche.', seconds: 10 },
]

export const SLEEP_WINDDOWN: Step[] = [
  { label: 'Lâche le téléphone', detail: 'Pose-le écran vers le bas.', seconds: 10 },
  ...breathing(6, [4, 7, 8, 0]),
  { label: 'Détends-toi', detail: 'Relâche la mâchoire, puis les épaules, puis les mains.', seconds: 30 },
]

// --- Nutrition ---
export const MATCHDAY_QUIZ: QuizQuestion[] = [
  { q: 'Ton match est à 20 h. Quand faire ton dernier vrai repas ?', options: ['Juste avant, vers 19 h 45', 'Vers 17 h', 'Pas de repas, ça fatigue', 'À 13 h, ça suffit'], answer: 1, why: 'Environ 3 h avant : tu as fini de digérer et tu as de l’énergie pour tout le match.' },
  { q: 'Que manger entre deux maps ?', options: ['Une boisson énergisante', 'Une barre chocolatée', 'Une banane et quelques amandes', 'Rien'], answer: 2, why: 'Ça donne de l’énergie qui dure, sans coup de fatigue juste après.' },
  { q: 'Combien boire pendant 4 h de jeu ?', options: ['Rien si tu n’as pas soif', 'Environ 1 litre d’eau, petit à petit', '3 litres d’un coup', 'Seulement du soda'], answer: 1, why: 'Même un petit manque d’eau suffit à moins bien te concentrer. Bois un peu, souvent.' },
  { q: 'Quel dîner avant un match le soir ?', options: ['Fast-food', 'Riz complet, poulet, légumes', 'Une pizza entière', 'Des pâtes sans rien'], answer: 1, why: 'Ça cale bien et l’énergie arrive petit à petit, sans te rendre lourd.' },
  { q: 'Tu sens un coup de fatigue en fin de match. Que faire ?', options: ['Boire deux canettes d’énergisant', 'Boire un verre d’eau et manger un fruit', 'Rien, ça va passer', 'Boire un triple café'], answer: 1, why: 'La fatigue vient souvent d’un manque d’eau ou de sucre, pas d’un manque de café.' },
]

export const CAFFEINE_QUIZ: QuizQuestion[] = [
  { q: 'Combien de caféine maximum par jour pour un adulte ?', options: ['1 café', 'Environ 4 cafés', '10 cafés', 'Il n’y a pas de limite'], answer: 1, why: 'Environ 4 cafés par jour pour un adulte. Beaucoup moins avant 18 ans.' },
  { q: 'Une grande canette d’énergisant (500 ml), c’est…', options: ['Presque rien', 'Autant que 2 cafés, avec beaucoup de sucre', 'Autant que 10 cafés', 'Pas de caféine'], answer: 1, why: 'Environ 2 cafés et 10 morceaux de sucre. Une seule canette, c’est déjà beaucoup.' },
  { q: 'Jusqu’à quelle heure peux-tu boire du café sans gêner ton sommeil ?', options: ['Minuit', '21 h', 'Environ 15 h', 'Ça ne change rien'], answer: 2, why: 'La caféine agit encore 5 à 6 h après. Après 15 h, tu t’endors plus tard.' },
  { q: 'Avant un match, la caféine…', options: ['Remplace une nuit de sommeil', 'Peut aider un peu si tu en prends peu, 30 min à 1 h avant', 'Rend plus précis si tu en prends beaucoup', 'Est obligatoire'], answer: 1, why: 'Un peu de caféine te réveille. Trop te stresse et fait trembler les mains : mauvais pour viser.' },
  { q: 'Pendant une LAN, quoi prendre à la place d’un énergisant ?', options: ['Un soda', 'De l’eau et des fruits secs', 'Un énergisant sans sucre', 'Un café toutes les heures'], answer: 1, why: 'Tu as de l’énergie sans trop de sucre ni trop de caféine.' },
]

// --- Communication ---
export const DEBRIEF_QUIZ: QuizQuestion[] = [
  { q: 'Après une défaite, quand parler de ce qui n’a pas marché ?', options: ['Tout de suite, à chaud', 'Le lendemain, en revoyant la VOD', 'Jamais', 'Pendant le match suivant'], answer: 1, why: 'Le lendemain, tu es plus calme. Avec la VOD, on parle de ce qui s’est vraiment passé.' },
  { q: 'Comment faire une remarque à un coéquipier ?', options: ['« Tu joues mal »', '« Sur ce round, si tu tiens Heaven, on gagne le duel à deux »', '« C’est toujours toi »', 'Ne rien dire'], answer: 1, why: 'Parle d’un moment précis et propose une solution. Critique l’action, pas la personne.' },
  { q: 'Qui parle pendant qu’on attaque un site ?', options: ['Tout le monde', 'L’IGL, et les autres pour les infos courtes', 'Personne', 'Le coach'], answer: 1, why: 'Pendant l’action, on laisse parler l’IGL. Les autres donnent seulement les infos utiles, en peu de mots.' },
  { q: 'Un coéquipier est en tilt. Que lui dire ?', options: ['« Calme-toi »', '« Prochain round, on joue B ensemble »', '« T’es nul »', 'Rien, l’ignorer'], answer: 1, why: 'Donne-lui un but simple à faire ensemble. Pas un ordre, pas un reproche.' },
]
