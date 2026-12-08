# Parcours E-sport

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

| Rôle | Écrans |
| --- | --- |
| Joueur | Accueil (programme du jour), Santé & sommeil (journal, conseils, prise de RDV), Nutrition (hydratation, guides), Communication et Réflexes (mini-jeux) |
| Gestionnaire d'équipe | Suivi de l'équipe, planning santé, licence structure |
| Professionnel de santé | Agenda (reçoit les RDV pris côté joueur), patients, abonnement praticien |

Le rôle se change dans la barre du haut. L'offre (Free / Pro / Élite) se change dans **Profil** pour simuler le contenu débloqué.

### Mini-jeux

Chaque partie enregistre un score et alimente un historique (record, évolution, dernières parties).

- Réflexes : Temps de réaction, Précision, Go / No-Go (Pro)
- Communication : Annonces rapides, Mémoire des annonces (Pro), Scénarios d'équipe (Élite)

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Charte graphique (couleurs, police, arrondis) | `src/theme.css` |
| Contenu de chaque offre (Free / Pro / Élite) et prix | `src/config/plans.ts` |
| Ajouter un mini-jeu | créer le composant dans `src/games/` puis l'ajouter à `src/games/registry.ts` |
| Praticiens fictifs | `src/data/practitioners.ts` |
| Guides sommeil / nutrition | `src/data/content.ts` |
| Équipe fictive (gestionnaire) | `src/data/team.ts` |
| Navigation et onglets par rôle | `src/components/Layout.tsx`, `src/App.tsx` |

## Stack

Vite + React + TypeScript, sans dépendance supplémentaire.
