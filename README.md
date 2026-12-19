# Exam Ready 2.0 — PROJECT FREEDOM

Application indépendante de préparation au français A2 : 24 exercices, 36 cartes FR/TH, 8 situations orales et 3 mini-examens originaux. Gratuit, sans compte par défaut. Les productions nécessitent une auto-évaluation ; l'assistant de relecture utilise des repères simples, pas une IA ni une note officielle. Les mini-examens de 30 min sont plus courts que le DELF.

## Utilisation
Ouvrir l'application via HTTPS, ou servir le dossier localement avec `python -m http.server 8765`. Ouvrir index.html directement peut fonctionner, mais stockage et installation PWA dépendent du navigateur. Les exercices d'écoute exigent une voix française locale installée. Les aides en thaï peuvent être masquées. Configurer les jours de révision, durée et date dans Mon planning.

## Données
La version 2 utilise la clé locale exam-ready-v20. Elle reprend la progression de la clé exam-ready-v01 si la nouvelle est absente et ne modifie pas les données historiques. Export/import JSON permet le transfert manuel. Les données corrompues sont protégées jusqu'à une action explicite. Aucun compte distant, aucune synchronisation cloud. Ne pas publier de sauvegarde personnelle.

## Tests
`node tests/test-app.cjs` (sans dépendance). Test navigateur : installer Playwright et Chromium, lancer le serveur, puis `python tests/browser_test.py` (CHROMIUM permet de définir l'exécutable). Vérifier audio et installation PWA sur l'appareil réel.

## Publication
Déployer les fichiers à la racine d'un dépôt Pages dédié. Le cache PWA v200 inclut les nouveaux fichiers et laisse intacte l'identité de l'installation. Après mise à jour, fermer/réouvrir ou rafraîchir la PWA. Pour revenir en arrière, restaurer le commit V1 et changer le cache du service worker ; les données V1 sont conservées.

Voir docs/ER2-ROADMAP.md et docs/CLOUD.md pour les phases ER.2.1 à ER.2.15.
