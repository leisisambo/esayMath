defineLesson({
  collection: "Anglais — Français",
  course: "Famille",
  lesson: "Membres de la famille",
  sourceLang: "fr-FR",
  targetLang: "en-US",
  thresholdMs: 6000,
  series: [
    {
      title: "Famille proche",
      notions: [
        { id: "mother", text: "maman", translation: "mother", emoji: "👩", sentence: { text: "My ___ is kind.", answer: "mother" } },
        { id: "father", text: "papa", translation: "father", emoji: "👨", sentence: { text: "My ___ works at the bank.", answer: "father" } },
        { id: "sister", text: "sœur", translation: "sister", emoji: "👧" },
        { id: "brother", text: "frère", translation: "brother", emoji: "👦" },
        { id: "baby", text: "bébé", translation: "baby", emoji: "👶" },
        { id: "parents", text: "parents", translation: "parents", emoji: "👨‍👩‍👧" }
      ]
    },
    {
      title: "Famille élargie",
      notions: [
        { id: "grandmother", text: "grand-mère", translation: "grandmother", emoji: "👵" },
        { id: "grandfather", text: "grand-père", translation: "grandfather", emoji: "👴" },
        { id: "aunt", text: "tante", translation: "aunt", emoji: "👩‍🦰" },
        { id: "uncle", text: "oncle", translation: "uncle", emoji: "👨‍🦱" },
        { id: "cousin", text: "cousin·e", translation: "cousin", emoji: "🧑" },
        { id: "daughter", text: "fille", translation: "daughter", emoji: "👧", sentence: { text: "Their ___ is five.", answer: "daughter" } }
      ]
    }
  ],
  exercises: {
    perSeries: ["choose-answer", "random-letters", "complete-blanks"],
    questionsPerExercise: 8
  }
});
