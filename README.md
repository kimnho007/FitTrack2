# FitTrack (PWA) — Phase 1

Application web installable (iPhone : Safari → Partager → Sur l'écran d'accueil).
Données 100 % locales (IndexedDB). Aucun serveur, aucun compte, aucun abonnement.

## Déploiement sans Mac (gratuit)
1. Créer un dépôt GitHub public et y envoyer ce dossier.
2. Réglages → Pages → Source : « GitHub Actions ».
3. Chaque envoi sur `main` lance les tests puis publie le site. L'adresse apparaît dans l'onglet Actions.

## Développement local (si Node 22+ est installé)
    npm install
    npm test        # tests du domaine (node:test)
    npm run dev

## Statut honnête
- Les 4 tests de `tests/nutrients.test.ts` sont réels. Les autres sont marqués `skip` et ne comptent pas comme réussis.
- Le shell Vite/PWA et le workflow GitHub n'ont pas pu être exécutés dans l'environnement de rédaction (pas de réseau pour installer les dépendances).
- Apple Santé : pas de lecture directe sur le web ; import via Raccourci iOS (Phase 5).

## Conventions
- `src/domain` : modèles et règles pures, sans DOM ni base (accès via `ports.ts`).
- Suppression logique (`deletedAt`) → annulation possible ; historique jamais écrasé.
- Valeurs nutritionnelles pour 100 g ; `undefined` = inconnu, jamais inventé.
