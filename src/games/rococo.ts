/** Easter egg : pseudo « Rococo » → le programme du jour devient la chorégraphie, en 5 parties sur la musique. */
import type { Step } from './Routine'

/** vidéo training avec le son : la musique et la danse restent synchronisées */
export const ROCOCO_VIDEO = `${import.meta.env.BASE_URL}video/rococo.mp4`

export const isRococo = (name: string) => name.trim().toLowerCase() === 'rococo'

export interface RococoPart {
  title: string
  /** début de l'extrait dans la vidéo, en secondes ; la durée = somme des étapes */
  start: number
  steps: Step[]
}

// Un pas par étape, relevés seconde par seconde sur la vidéo training (même bande-son que le mp3, sans décalage). Garder la somme des secondes = durée de la partie.
export const ROCOCO_PARTS: RococoPart[] = [
  { title: 'Rococo · Intro', start: 0, steps: [
    { label: 'En place', detail: 'Debout, bras le long du corps.', seconds: 2 },
    { label: 'Accroupis-toi', detail: 'Genoux pliés, mains sur les genoux.', seconds: 2 },
    { label: 'Remonte', detail: 'Redresse-toi, genoux souples.', seconds: 1 },
    { label: 'Bras sur la tête', detail: 'Un bras plié au-dessus de la tête.', seconds: 2 },
    { label: 'Marche', detail: 'Change de place avec le groupe.', seconds: 3 },
    { label: 'Grand squat', detail: 'Jambes écartées, bien bas.', seconds: 2 },
    { label: 'Bras en l’air', detail: 'Mains au-dessus de la tête.', seconds: 2 },
    { label: 'Genou levé', detail: 'Monte un genou.', seconds: 1 },
    { label: 'Pas de côté', detail: 'Jambes pliées, penche-toi sur le côté.', seconds: 2 },
    { label: 'Bras croisés en l’air', detail: 'Croise les bras au-dessus de la tête.', seconds: 1 },
    { label: 'Pointe en l’air', detail: 'Un bras tendu vers le haut.', seconds: 3 },
    { label: 'Les ailes', detail: 'Bras écartés, coudes pliés.', seconds: 3 },
    { label: 'Main sur la hanche', detail: 'Une main sur la hanche.', seconds: 2 },
    { label: 'Main sur le cœur', detail: 'L’autre main devant la poitrine.', seconds: 2 },
  ] },
  { title: 'Rococo · Couplet et refrain', start: 28, steps: [
    { label: 'Penche-toi', detail: 'Buste en avant.', seconds: 1 },
    { label: 'Bras pliés en l’air', detail: 'Coudes pliés au-dessus des épaules.', seconds: 2 },
    { label: 'Fente', detail: 'Grande fente sur le côté.', seconds: 2 },
    { label: 'Change de jambe', detail: 'Fente de l’autre côté.', seconds: 2 },
    { label: 'Descends', detail: 'Genoux pliés.', seconds: 1 },
    { label: 'Index vers le ciel', detail: 'Pointe en haut avec un doigt.', seconds: 1 },
    { label: 'Plonge vers l’avant', detail: 'Tête basse, buste penché.', seconds: 2 },
    { label: 'Mains aux genoux', detail: 'Reste penché, mains sur les genoux.', seconds: 2 },
    { label: 'Coup de genou', detail: 'Monte le genou.', seconds: 1 },
    { label: 'Balance les bras', detail: 'Les bras montent vers le haut.', seconds: 2 },
    { label: 'Accroupi', detail: 'Descends bas, penché en avant.', seconds: 1 },
    { label: 'Bras tendu', detail: 'Un bras tendu sur le côté.', seconds: 1 },
    { label: 'Mains sur le cœur', detail: 'Mains jointes devant la poitrine.', seconds: 3 },
    { label: 'Fais vibrer les mains', detail: 'Bouge-les sur le rythme.', seconds: 2 },
    { label: 'Marche', detail: 'Avance tranquillement.', seconds: 4 },
    { label: 'Mains jointes', detail: 'Mains devant le ventre.', seconds: 1 },
    { label: 'Bras en l’air', detail: 'Lève un bras.', seconds: 1 },
    { label: 'Penche-toi', detail: 'Buste vers l’avant.', seconds: 1 },
  ] },
  { title: 'Rococo · Couplet 2', start: 58, steps: [
    { label: 'Freestyle', detail: 'Avance librement vers l’avant.', seconds: 4 },
    { label: 'Tourne', detail: 'Un tour sur toi-même.', seconds: 2 },
    { label: 'Main dans les cheveux', detail: 'Une main derrière la tête.', seconds: 1 },
    { label: 'Marche', detail: 'Reviens dans la ligne.', seconds: 2 },
    { label: 'Fente', detail: 'Grand pas en fente.', seconds: 2 },
    { label: 'Glisse', detail: 'Pas glissé sur le côté.', seconds: 1 },
    { label: 'Plonge', detail: 'Penche-toi vers le sol.', seconds: 1 },
    { label: 'Remonte', detail: 'Redresse-toi.', seconds: 1 },
    { label: 'Marche en rythme', detail: 'Petits pas sur le temps.', seconds: 2 },
    { label: 'Bras tendus', detail: 'Bras écartés sur les côtés.', seconds: 2 },
    { label: 'Bras en diagonale', detail: 'Balance les bras en diagonale.', seconds: 2 },
    { label: 'Grand squat', detail: 'Très bas, jambes écartées.', seconds: 2 },
    { label: 'Bras devant', detail: 'Tends les bras devant toi.', seconds: 1 },
    { label: 'Pointe en l’air', detail: 'Un bras vers le haut.', seconds: 2 },
    { label: 'Descends', detail: 'Genoux pliés.', seconds: 1 },
  ] },
  { title: 'Rococo · Refrain', start: 84, steps: [
    { label: 'Plonge vers l’avant', detail: 'Tête basse.', seconds: 1 },
    { label: 'Remonte', detail: 'Redresse-toi.', seconds: 1 },
    { label: 'Bras en l’air', detail: 'Lève un bras.', seconds: 1 },
    { label: 'Bras tendu', detail: 'Bras tendu sur le côté.', seconds: 1 },
    { label: 'Coup de genou', detail: 'Monte le genou.', seconds: 1 },
    { label: 'Accroupi', detail: 'Descends bas sur le côté.', seconds: 1 },
    { label: 'Bras tendu', detail: 'Bras tendu de l’autre côté.', seconds: 1 },
    { label: 'Mains sur le cœur', detail: 'Mains jointes devant la poitrine.', seconds: 3 },
    { label: 'Balance les bras', detail: 'Les bras balancent.', seconds: 2 },
    { label: 'Glisse', detail: 'Pas glissé sur le côté.', seconds: 1 },
    { label: 'En ligne', detail: 'Rejoins la ligne du groupe.', seconds: 3 },
    { label: 'Pieds joints', detail: 'Mains jointes devant la taille.', seconds: 2 },
  ] },
  { title: 'Rococo · Final', start: 102, steps: [
    { label: 'Freestyle', detail: 'Avance vers la caméra.', seconds: 3 },
    { label: 'Les grandes ailes', detail: 'Bras ouverts à l’horizontale.', seconds: 2 },
    { label: 'Marche', detail: 'Avance en te balançant.', seconds: 3 },
    { label: 'Bras tendu', detail: 'Un bras sur le côté.', seconds: 1 },
    { label: 'Main vers le ciel', detail: 'Une main levée.', seconds: 2 },
    { label: 'Penche-toi', detail: 'Buste en avant.', seconds: 2 },
    { label: 'Grand pas', detail: 'Un grand pas sur le côté.', seconds: 1 },
    { label: 'Main au sol', detail: 'Pose une main par terre.', seconds: 1 },
    { label: 'Genoux au sol', detail: 'Pose les genoux.', seconds: 1 },
    { label: 'Relève-toi', detail: 'Remonte d’un coup.', seconds: 1 },
    { label: 'À quatre pattes', detail: 'Mains et genoux au sol.', seconds: 3 },
    { label: 'Saute', detail: 'Un petit saut.', seconds: 1 },
    { label: 'Atterris', detail: 'Genoux souples.', seconds: 1 },
    { label: 'Bras croisés', detail: 'Croise les bras sur la poitrine.', seconds: 2 },
    { label: 'Tiens la pose', detail: 'Ne bouge plus jusqu’à la fin !', seconds: 2 },
  ] },
]
