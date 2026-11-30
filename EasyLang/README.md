# EasyLang

Application web locale pour apprendre du vocabulaire et réviser avec des exercices générés depuis les notions d’une leçon.

## Lancer

Ouvrir `index.html` dans un navigateur récent. Pour utiliser les Web Workers et le service worker sans restriction, lancer un serveur statique local depuis ce dossier (par exemple `python -m http.server 8000`), puis ouvrir `http://localhost:8000`.

Les cours, leçons, images, résultats et statistiques restent dans IndexedDB du navigateur. Les fichiers `lesson-worker.js` et `docs/LESSON_API.md` documentent le worker et l’API déclarative.

## Structure

- `index.html` : interface, stockage IndexedDB, gestion des collections et rendu iframe.
- `lesson-worker.js` : progression par notion, dans un worker propre à chaque onglet.
- `lessons/famille-membres.js` : exemple prêt à coller dans le modal d’ajout.
- `docs/LESSON_API.md` : format des leçons et protocole d’extension.
