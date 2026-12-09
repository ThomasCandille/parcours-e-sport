# CLUTCH (Parcours E-sport)

Prototype d'application web mobile : le « Doctolib de l'e-sport » + un espace d'entraînement quotidien
(santé/sommeil, nutrition, communication, réflexes) pour les joueurs compétitifs.

Projet scolaire. Données fictives, aucune base de données : tout est stocké dans le `localStorage` du navigateur.

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Déploiement

Site 100 % statique (routage par hash `#/…`), déployable tel quel :

- **Vercel / Netlify** : commande de build `npm run build`, dossier de sortie `dist`.
- **GitHub Pages** : publier le dossier `dist` (ajouter `base: '/parcours-e-sport/'` dans `vite.config.ts`).

## Fonctionnalités

Application freemium de santé préventive et de préparation à la performance pour les joueurs compétitifs amateurs et semi-pros (16-25 ans).

| Rôle | Écrans |
| --- | --- |
| Joueur | Accueil (bilan, programme du jour), Programme (5 domaines), Praticiens (prévention incluse + annuaire), Profil (formule) |
| Coach | Tableau de bord d'équipe, planning (exercices collectifs), Pack équipe |

Le rôle se change dans la barre du haut. La formule (Découverte / Pro / Élite) se change dans **Profil** pour simuler le contenu débloqué.

### Parcours joueur

- **Bilan initial** : 10 questions, un score par domaine et une priorité. Bilan mensuel avec la formule Pro.
- **5 domaines, 20 exercices** : Kiné (routines guidées), Santé mentale (respirations, reset anti-tilt, journal de sommeil), Nutrition (quiz, hydratation, guides), Concentration (réaction, précision, Go / No-Go, Stroop), Communication (annonces, mémoire, scénarios, quiz débrief).
- **Analyse** après chaque exercice : niveau, explications, conseils et tendance.
- **RDV de prévention inclus** (20 min en visio) : Pro = 1 au choix, Élite = kiné, psy et diététicien chaque trimestre. Les autres consultations de l'annuaire sont payées directement au praticien.

### Formules

| Formule | Prix TTC/mois | Contenu |
| --- | --- | --- |
| Découverte | Gratuit | Bilan initial, 1 exercice par domaine, annuaire |
| Pro | 12,99 € | Programmes complets, bilan mensuel, 1 RDV au choix à l'inscription |
| Élite | 44,99 € | Tout le Pro, programmes ajustés par les spécialistes, 3 RDV par trimestre |
| Pack équipe | dès 69 € | Jusqu'à 7 joueurs, programmes complets, exercices collectifs, tableau de bord coach, sans RDV |

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Charte graphique (couleurs, police, arrondis, couleurs des formules) | `src/theme.css` |
| Formules : prix, contenu affiché, fonctionnalités verrouillées | `src/config/plans.ts` |
| Quota de RDV inclus | `src/config/visits.ts` |
| Domaines (nom, icône, conseil) | `src/config/domains.ts` |
| Ajouter un exercice | routine ou quiz dans `src/games/exercises.ts`, ou composant dans `src/games/`, puis l'ajouter à `src/games/registry.ts` (garder 1 exercice `free` par domaine) |
| Analyse des résultats | `src/games/analysis.ts` |
| Questions du bilan | `src/screens/joueur/Checkup.tsx` |
| Praticiens fictifs | `src/data/practitioners.ts` |
| Guides sommeil / nutrition | `src/data/content.ts` |
| Équipe fictive (coach) | `src/data/team.ts` |
| Navigation et onglets par rôle | `src/components/Layout.tsx`, `src/App.tsx` |

## Stack

Vite + React + TypeScript, sans dépendance supplémentaire.
