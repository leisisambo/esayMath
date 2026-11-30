# API des leçons EasyLang (v1)

Une leçon est un script JavaScript collé dans le modal **Ajouter une leçon**. Il appelle `defineLesson({...})` avec un objet déclaratif. Les données sont transmises à l’iframe, qui affiche les slides et génère les exercices. Le parent conserve les données utilisateur dans IndexedDB.

## Schéma minimal

```js
defineLesson({
  collection: "Anglais — Français",
  course: "Famille",
  lesson: "Membres de la famille",
  sourceLang: "fr-FR",
  targetLang: "en-US",
  thresholdMs: 6000,
  series: [{
    title: "Famille proche",
    notions: [{
      id: "mother",
      text: "maman",
      translation: "mother",
      imageUrl: "",
      emoji: "👩",
      sentence: { text: "My ___ is kind.", answer: "mother" },
      meta: {}
    }]
  }],
  exercises: {
    perSeries: ["choose-answer", "random-letters", "complete-blanks"],
    questionsPerExercise: 8
  }
});
```

Chaque notion a un `id` unique dans la leçon, `text` (langue source), `translation` (langue cible), et facultativement `textLang`, `translationLang`, `imageUrl`, `audioUrl`, `emoji`, `sentence`, `meta`. Si les langues ne sont pas précisées au niveau d’une notion, l’application prend `sourceLang` et `targetLang`.

Les séries regroupent les notions en paquets. Une série sans `sentence` exploitable reçoit un choix multiple à la place du remplissage de trous. `questionsPerExercise` règle le nombre de questions de chaque série; `perSeries` indique les types à mélanger.

## Types intégrés

- `choose-answer` : choix de la traduction parmi des distracteurs de la série. Le rendu accepte les métadonnées `questionFormat: "text" | "audio" | "image+text"` et `optionFormat: "text" | "audio" | "image"` lorsqu’elles sont renseignées dans le script (l’interface les prend en charge au rendu).
- `random-letters` : lettres mélangées à cliquer pour composer la traduction.
- `complete-blanks` : phrase `sentence.text` comportant `___` (ou plusieurs underscores/points); `sentence.answer` contient la réponse attendue.

Les réponses sont comparées sans tenir compte de la casse. Pour les phrases à trous, v1 utilise un champ de saisie et une réponse unique.

## Images et voix

Une URL distante peut être placée dans `imageUrl`. L’image illustrative du slide est cliquable pour charger une image locale, enregistrée dans le store IndexedDB `images` puis associée au script de la leçon. Les boutons audio utilisent `speechSynthesis` et les codes BCP-47. Les navigateurs et systèmes sans voix correspondante utilisent leurs voix disponibles.

## Données enregistrées

`lessonProgress` mémorise « compris / à revoir » par série. `notionStats` conserve tentatives, réussites, temps moyen et statut. `interactions` conserve les durées et scores de série; `exercises` conserve réponses, solutions, type et durée. L’export Excel produit des feuilles Interactions, Exercices et Notions.

## Personnalisation et protocole

L’affichage de la leçon est contenu dans une iframe par onglet; chaque onglet crée aussi `lesson-worker.js`. La fenêtre parent reçoit les messages `understood`, `answer`, `results` et `image` avec l’identifiant de leçon. Le worker reçoit `init` et `answer`, met à jour les statistiques en mémoire et répond par `ready` ou `persist`. Les messages sont des objets `{type, ...payload}`.

Le rendu iframe est défini dans `frameDoc()` dans `index.html`. Une leçon peut ajouter des propriétés `meta` et des formats de question/options, mais le contrat déclaratif standard reste `defineLesson`. Les scripts invalides sont interceptés à l’ouverture et présentés dans l’onglet de la leçon.

## Exemple complet

Le script `../lessons/famille-membres.js` est prêt à coller dans le modal d’ajout.
