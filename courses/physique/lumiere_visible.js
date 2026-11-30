/* Lecon EasyMath : lumiere visible, couleurs et dispersion. */
EM.lesson({
  slides: [
    `# La lumière visible

La lumière visible est la partie du spectre électromagnétique que l’œil humain peut détecter. Elle se situe entre les infrarouges et les ultraviolets.

![La lumière visible parmi les rayonnements électromagnétiques](https://images.openai.com/static-rsc-4/2BKfsm0zUJ4r07cbcCCd5U4O9WM-jLzeZ59FQAe8l4ufFWhkRllT5e2JMr-pxhxR2hzLBgJcP4Bzt5FjIRt8gQ6_KbeU8lltFxGBhKSS5epDD1wmTRxvtW800YnQzWvpaC4vBAlz1C5M5jdq0g81HfvQU0ySd-djKf4xnsrT_Bu35-KsK4AyWx4kltKJ_qDF?purpose=fullsize)

Ses longueurs d’onde sont approximativement comprises entre **380 nm et 750 nm**. Ces limites sont des repères : elles varient légèrement selon les conventions et les personnes.`,

    `# Le nanomètre

Le nanomètre (nm) est une unité de longueur :

$$1\\,\\text{nm}=10^{-9}\\,\\text{m}$$

Les longueurs d’onde visibles sont donc très petites. Par exemple, une lumière rouge de 650 nm a une longueur d’onde de :

$$650\\,\\text{nm}=650\\times10^{-9}\\,\\text{m}=6{,}5\\times10^{-7}\\,\\text{m}$$

![Ordres de grandeur des longueurs d’onde électromagnétiques](https://images.openai.com/static-rsc-4/7WLYhg9ZOQGmNkqa86mQFCAbCpfJlmoAker_kgYbuFyKH_kr6JkhV8rK8xbKylijHiIjvocEljzr2udb4sOVYU7vWnhHNCZRZ6-AZeV1JxfU1DbuNkH8u6aV6VUXII6wD7toViEMHUC_Bni_uGYIPNP5_EWqOQX0nLe5udvXiW_azGjgpXasK3NGDaFCoKRt?purpose=fullsize)`,

    `# Les couleurs du spectre visible

De la plus grande longueur d’onde à la plus petite, on rencontre généralement : **rouge, orange, jaune, vert, bleu, indigo, violet**. Les couleurs forment un spectre continu, sans frontières nettes.

| Couleur | Longueur d’onde approximative |
| --- | --- |
| Rouge | 620–750 nm |
| Orange | 590–620 nm |
| Jaune | 570–590 nm |
| Vert | 495–570 nm |
| Bleu | 450–495 nm |
| Indigo | 425–450 nm |
| Violet | 380–425 nm |

![Longueurs d’onde associées aux couleurs visibles](https://images.openai.com/static-rsc-4/JEf7fO_rKAeWb1QtHgFxUXSEan0RBy7Zar7qa-lqNqfTXeZIYR6g11vWDqIz96LQAoTREOTwaJYigv2peVFbbklzLBb-O8iBMssD3kmQhSYBVZFEam9CAhA2NpGPZBdjf_ksij95be-UTTmghukvNF6Po5Qev1mO62hfCn-vOqWMkcoor79vfebG9zQR5Qj7?purpose=fullsize)`,

    `# Couleur, longueur d’onde et fréquence

Dans le vide, la lumière se propage à $c=3\\times10^8\\,\\text{m/s}$ et $c=\\lambda f$. Donc :

$$f=\\frac{c}{\\lambda}$$

Quand la longueur d’onde diminue, la fréquence augmente. Le rouge a une longueur d’onde plus grande et une fréquence plus faible que le bleu ou le violet.

Exemple : pour une lumière rouge de 700 nm, $f\\approx4{,}29\\times10^{14}\\,\\text{Hz}$. Pour une lumière bleue de 450 nm, $f\\approx6{,}67\\times10^{14}\\,\\text{Hz}$.

![La lumière bleue et ses longueurs d’onde](https://images.openai.com/static-rsc-4/RfvgKNA1ACyvW14NcEj3HXLrKi8-T5V2_jgvZHllHr5gKlpQ3QmriKfocJfWIYgkumgZX8EUdbKfhzT4fm3XYb-DH-7EN3flWMfd2xMOEWnnqxfm1S6k72aFIa7z6aEYKz6KmAR3eSBwfI57v5spGfG9pt9Ii811Z9ZsJJJJZYjVZEP239APjn8pGr7TOtIr?purpose=fullsize)`,

    `# Comment l’œil perçoit-il les couleurs ?

La rétine contient des bâtonnets, utiles notamment en faible luminosité, et des cônes, qui contribuent à la perception des couleurs. Il existe trois grandes catégories de cônes sensibles à différentes régions du spectre.

Le cerveau combine leurs réponses pour construire notre perception des couleurs.

![Illustration de la perception visuelle et des photorécepteurs](https://images.openai.com/static-rsc-4/YrO5KlcT944w09fEIvsXq5jJvTLW4_kY7eS6eUYf2sfwszvbrJKwRycXxEHPc8XZrm2FCiI2BAv8dAfYettTs6Fjdve0pAk38_UJnvWzq8WGaeEKe6zdm0hKJEbCYmsBMEicoowDj05gmUhwarWDCzxyWY5ibIi8zLBPIWPZ3QLKaaYHmo-Nt4c9lRvKt1eS?purpose=fullsize)`,

    `# Pourquoi une pomme paraît-elle rouge ?

La lumière blanche contient plusieurs longueurs d’onde. La surface d’une pomme en absorbe une partie et renvoie davantage vers nos yeux de lumière associée au rouge. Notre système visuel interprète cette lumière comme rouge.

Un objet n’émet donc pas nécessairement sa propre lumière : il peut réfléchir une partie de la lumière qu’il reçoit.

![Réflexion et absorption de la lumière par un objet coloré](https://images.openai.com/static-rsc-4/wDT7zK5zNhuZ_sF-uw0StF3WrC2ZC4C5egCLf2jUXQhpj-XeDgGZ4g45ukRlQ20_pJ1N-ODBLgYhOJVwTH691274k-AsFlDV0xQwW65YVmLN440Mt26IjYQwfX_FxMr-0I5ZslbRcJwoijXDqjiTSgbogkhGitVPPz4Wee36_o62gv6bn4A-QH3_wN7DfTE4?purpose=fullsize)`,

    `# La dispersion par un prisme

La lumière blanche est composée de plusieurs couleurs. Dans un prisme, les différentes longueurs d’onde sont réfractées différemment : la lumière se disperse et les couleurs se séparent.

Dans un prisme de verre ordinaire, le violet est généralement plus dévié que le rouge.

Ce phénomène s’appelle la **dispersion de la lumière**.`,

    `# Calculer la fréquence d’une lumière verte

Une lumière verte a une longueur d’onde de 500 nm. Convertissons d’abord en mètres :

$$\\lambda=500\\times10^{-9}\\,\\text{m}$$

Puis utilisons $f=\\frac{c}{\\lambda}$ :

$$f=\\frac{3\\times10^8}{500\\times10^{-9}}=6\\times10^{14}\\,\\text{Hz}$$

Sa fréquence est donc de 600 000 milliards d’oscillations par seconde.`,

    `# À retenir

- La lumière visible correspond approximativement à des longueurs d’onde de 380 à 750 nm.
- Du rouge au violet, la longueur d’onde diminue et la fréquence augmente.
- La fréquence se calcule avec $f=\\frac{c}{\\lambda}$.
- Les cônes de la rétine participent à la perception des couleurs.
- Un prisme disperse la lumière blanche en différentes couleurs.

La prochaine leçon portera sur les hautes fréquences : ultraviolet, rayons X et rayons gamma.`
  ],
  rounds: 10,
  exercises: [
    {
      type: 'Ordre des couleurs',
      generate() {
        const prompts = [
          'Quelle couleur visible possède généralement la plus grande longueur d’onde ?',
          'Parmi ces couleurs, laquelle est la plus proche de l’extrémité des grandes longueurs d’onde ?',
          'Quelle couleur se trouve du côté des grandes longueurs d’onde du spectre visible ?'
        ];
        return { question: prompts[Math.floor(Math.random() * prompts.length)],
          choices: ['Bleu', 'Vert', 'Rouge', 'Violet'], correctIndex: 2,
          steps: ['Dans le spectre visible, le rouge a la plus grande longueur d’onde, autour de 620 à 750 nm.'] };
      }
    },
    {
      type: 'Convertir des nanomètres en mètres',
      generate() {
        const nm = [400, 450, 500, 550, 600, 650, 700][Math.floor(Math.random() * 7)];
        const coeff = (nm / 100).toString().replace('.', ',');
        const answer = `${coeff} × 10⁻⁷ m`;
        const prompts = [`Convertis ${nm} nm en mètres.`, `Quelle longueur en mètres correspond à ${nm} nm ?`,
          `Exprime $${nm}\\,\\text{nm}$ en mètres.`];
        const wrong = [`${nm} × 10⁻⁶ m`, `${nm * 10} × 10⁻⁹ m`, `${nm} × 10⁻⁸ m`];
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [answer, ...wrong], correctIndex: 0,
          steps: ['$1\\,\\text{nm}=10^{-9}\\,\\text{m}$.', `$${nm}\\,\\text{nm}=${nm}\\times10^{-9}\\,\\text{m}=${answer}$.`] };
      }
    },
    {
      type: 'Calculer une fréquence visible',
      generate() {
        const nm = [400, 450, 500, 600, 750][Math.floor(Math.random() * 5)];
        const coeff = (3000 / nm).toFixed(2).replace('.', ',');
        const answer = `${coeff} × 10¹⁴ Hz`;
        const prompts = [`Quelle est la fréquence dans le vide d’une lumière de ${nm} nm ?`,
          `Calcule $f$ pour une longueur d’onde de $${nm}\\,\\text{nm}$.`,
          `Une lumière a une longueur d’onde de ${nm} nm. Détermine sa fréquence.`];
        const wrong = [2.5, 4, 5, 6, 6.67, 7.5].filter(x => Math.abs(x - 3000 / nm) > 0.2).slice(0, 3)
          .map(x => `${String(x).replace('.', ',')} × 10¹⁴ Hz`);
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [answer, ...wrong], correctIndex: 0,
          steps: ['$f=\\frac{c}{\\lambda}$ et $1\\,\\text{nm}=10^{-9}\\,\\text{m}$.',
            `$f=\\frac{3\\times10^8}{${nm}\\times10^{-9}}\\approx${answer}$.`] };
      }
    },
    {
      type: 'Comparer fréquence et longueur d’onde',
      generate() {
        const asksFrequency = Math.random() < 0.5;
        const answer = asksFrequency ? 'La lumière violette' : 'La lumière rouge';
        const prompts = asksFrequency ? [
          'Entre une lumière rouge et une lumière violette, laquelle a la fréquence la plus élevée ?',
          'Quelle couleur visible correspond généralement à une fréquence plus élevée : rouge ou violet ?',
          'Laquelle a la fréquence la plus grande, la lumière rouge ou la lumière violette ?'
        ] : [
          'Entre une lumière rouge et une lumière violette, laquelle a la longueur d’onde la plus grande ?',
          'Quelle couleur visible correspond généralement à une longueur d’onde plus grande : rouge ou violet ?',
          'Laquelle a la longueur d’onde la plus grande, la lumière rouge ou la lumière violette ?'
        ];
        return { question: prompts[Math.floor(Math.random() * prompts.length)],
          choices: [answer, asksFrequency ? 'La lumière rouge' : 'La lumière violette', 'Elles sont toujours identiques'], correctIndex: 0,
          steps: ['Le violet a une longueur d’onde plus courte et donc une fréquence plus élevée que le rouge.'] };
      }
    },
    {
      type: 'Perception et dispersion des couleurs',
      generate() {
        const items = [
          { q: 'Comment s’appelle la séparation des couleurs de la lumière blanche par un prisme ?', a: 'La dispersion', wrong: ['La réflexion', 'L’absorption', 'La transmission'], why: 'Un prisme réfracte différemment les longueurs d’onde : la lumière blanche est dispersée.' },
          { q: 'Quelles cellules de la rétine contribuent principalement à la perception des couleurs ?', a: 'Les cônes', wrong: ['Les bâtonnets uniquement', 'Les pupilles', 'Les paupières'], why: 'Les cônes répondent à différentes régions du spectre et contribuent à la perception colorée.' },
          { q: 'Pourquoi une pomme éclairée par une lumière blanche peut-elle paraître rouge ?', a: 'Elle renvoie davantage de lumière rouge vers nos yeux', wrong: ['Elle transforme toute lumière en chaleur', 'Elle émet toujours sa propre lumière rouge', 'Elle absorbe toutes les couleurs sauf le bleu'], why: 'Un objet coloré absorbe une partie de la lumière reçue et en réfléchit une autre partie.' }
        ];
        const item = items[Math.floor(Math.random() * items.length)];
        const formulations = [item.q, `Choisis la bonne réponse : ${item.q}`, `À propos de la lumière visible : ${item.q}`];
        return { question: formulations[Math.floor(Math.random() * formulations.length)], choices: [item.a, ...item.wrong], correctIndex: 0, steps: [item.why] };
      }
    }
  ]
});
