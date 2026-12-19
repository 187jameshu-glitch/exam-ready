# ER.2.12–2.13 — compte et synchronisation (préparés, non activés)

Décision : ne configurer aucun compte ni projet cloud pour l'instant. La PWA ne charge aucun SDK distant ; aucune donnée personnelle de révision n'est transmise. L'écran Compte explique le mode local et la sauvegarde manuelle.

## Activation future, avec consentement

1. Créer un projet Supabase dédié sur une offre sans facturation ; vérifier les limites avant activation. Ne jamais utiliser un projet Smart Resume ou Gamewise.
2. Configurer un identifiant OAuth Google, un écran de consentement et l'URL de rappel exacts depuis la console Supabase. Configurer la Site URL et les redirections autorisées pour Exam Ready. Ne jamais committer le secret Google ni la clé Supabase service_role.
3. Utiliser une version épinglée et auditée de supabase-js ; créer le client avec l'URL du projet et la clé publishable. Auth via OAuth Google (PKCE). Après connexion, confirmer explicitement avant tout premier transfert.
4. Modèle à implémenter et tester sur projet isolé : table exam_ready_progress (user_id uuid PK liée à auth.users(id) ON DELETE CASCADE, payload jsonb validé limité à 1 Mo, revision positive, updated_at). RLS activée, aucun droit anon, authenticated SELECT/INSERT/UPDATE/DELETE sur sa propre ligne uniquement (auth.uid() = user_id). UPDATE avec USING et WITH CHECK. Pas de service_role dans le navigateur. Mettre à jour conditionnellement sur revision ; si conflit, proposer garder local / récupérer le cloud / exporter les deux, sans fusion silencieuse.
5. Conserver le mode invité hors connexion ; synchronisation explicite seulement après consentement. Avant import cloud, appliquer la même validation stricte que l'import local. Ne pas écraser les données locales sans confirmation. En cas d'erreur, local intact. À la déconnexion, empêcher le compte suivant de voir les données du précédent ; prévoir suppression et export.
6. Tests bloquants : utilisateur A ne peut ni lire ni modifier B ; accès anonyme refusé ; compte Google réel en environnement test ; révision concurrente ; absence réseau ; effacement, révocation, reprise et données corrompues. Vérifier les règles avec les comptes réels ; ne pas activer sans ces tests.

Documentation officielle :
- https://supabase.com/docs/guides/auth/social-sign-in/auth-google
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/auth/sessions/pkce-flow

Statut : architecture et parcours utilisateur conçus, écran local opérationnel, OAuth, base et synchronisation distante non implémentés ni testés en production. Export/import local opérationnel.
