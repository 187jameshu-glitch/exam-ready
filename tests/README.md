# Tests Exam Ready 2.0

Depuis la racine : `node tests/test-app.cjs` exécute les 17 tests de logique sans dépendance. Pour le test navigateur, lancer `python -m http.server 8765`, installer Playwright et Chromium, puis `python tests/browser_test.py` (variable CHROMIUM si nécessaire). Le workflow GitHub Actions effectue également une validation navigateur.
