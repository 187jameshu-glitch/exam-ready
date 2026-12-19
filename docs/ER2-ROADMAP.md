# EXAM READY 2.0 — phases ER.2.1 à ER.2.15

## ER.2.1 Audit
Référence V1 : commit cd7c863dd826c0f678e08a0f95b3597aae8b31b9 (branche backup-v1.0.1-before-er2). 9 fichiers, application statique, 16 exercices, 24 cartes, 6 simulations, 2 mini-examens. Forces : fonctionnement local, instructions français-thaï, données exportables et service worker. Risques : dépendance aux voix FR locales, pas de note automatique valide, contenu limité, données par navigateur et cache ancien. Priorité : renforcer l'entraînement avant la connexion cloud.

## ER.2.2–2.11
- ER.2.2 : identité visuelle encre/menthe, composants responsive, navigation et compte, accessibilité clavier.
- ER.2.3 : dashboard avec progression, erreurs, cartes et recommandation ciblée.
- ER.2.4 : parcours par compétence, méthodes et ordre adapté aux lacunes.
- ER.2.5/6 : 6 exercices de lecture et 6 d'écoute (QCM corrigés FR/TH). Audio de synthèse locale ; tester sur chaque téléphone.
- ER.2.7/8 : 6 exercices écrits et 6 oraux ; 8 simulations guidées ; modèles, critères de relecture et assistance thaï.
- ER.2.9 : assistant local heuristique pour longueur, ouverture, formule de fin et connecteurs. Pas d'IA générative, pas de correction grammaticale ou de notation automatique FIABLE. QCM corrigés automatiquement.
- ER.2.10 : 3 mini-examens de 30 min, mode strict à remise automatique, 2 écoutes maximum par document, transcription après bilan ; mode libre et chrono conseillé conservés. Simulations originales courtes, pas des examens officiels. Épreuve DELF A2 réelle : compréhension orale ~25 min, écrite 30 min, production écrite 45 min, oral 6–8 min + préparation 10 min. Source : https://www.france-education-international.fr/en/document/delf-a2-tp-candidat-ind
- ER.2.11 : planning sur 14 jours, jours choisis (défaut lun/mar/jeu/ven), durée par jour et date d'examen optionnelle. Les erreurs sont prioritaires, pas de promesse de réussite.

## ER.2.12–2.13
Voir CLOUD.md. Préparation uniquement, pas de compte Google activé ni de synchronisation distante. Sauvegardes JSON manuelles.

## ER.2.14 — modèle économique, sans paiement
Version gratuite : toutes les fonctionnalités actuelles, aucun blocage avant les examens. Valider d'abord l'utilité auprès de 10–20 candidats volontaires ; mesurer la proportion qui termine 5 exercices, revient après une semaine et déclare le planning utile. Objectifs de test indicatifs : ≥50 % terminent 5 exercices, ≥30 % reviennent à J+7, ≥60 % jugent utile le planning. Recueillir le feedback avec consentement, sans collecte cachée. Expérimenter ensuite une offre facultative à achat unique de packs de contenus originaux après avoir évalué la disposition à payer (p. ex. prix-test 4,99–9,99 € non contractuel). Coûts, taxes, conformité, droit des consommateurs, données, support et paiement à étudier avant commercialisation. Aucun abonnement ni paiement implémenté. GO seulement si intérêt réel et coûts soutenables ; NO-GO si les révisions ne sont pas utilisées ou si le coût dépasse les revenus. Pas de promesse de diplôme.

## ER.2.15 — tests et stabilisation
17 tests unitaires/runtime de logique Node réussis localement. Test navigateur via GitHub Actions : voir les résultats du workflow Exam Ready validation. Migration des données V1 vers une nouvelle clé V2, V1 reste intacte. Aucune inscription et aucune dépendance réseau pour l'exécution. Cache V2 distinct. Tester installation et voix FR sur Android réel puis Safari/iOS ou Chrome macOS avant utilisation critique. Garder la branche de sauvegarde V1.
