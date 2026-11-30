/* Lecon EasyMath : introduction au spectre electromagnetique. */
EM.lesson({
  slides: [
    `# Le spectre électromagnétique

Le spectre électromagnétique rassemble toutes les ondes électromagnétiques. On les classe selon leur fréquence et leur longueur d’onde.

![Vue d’ensemble du spectre électromagnétique](https://as2.ftcdn.net/v2/jpg/08/15/21/15/1000_F_815211546_zJrdBmh12SJtcGgmCb98BO8d5YgvmqPO.jpg)`,

    `# Trois grandes zones

Pour commencer, on distingue trois zones :

- **Basses fréquences** : ondes radio et micro-ondes.
- **Lumière visible** : du rouge au violet.
- **Hautes fréquences** : ultraviolet, rayons X et rayons gamma.

Nous étudierons ces zones dans trois chapitres. Avant cela, il faut comprendre la fréquence et la longueur d’onde.`,

    `# Qu’est-ce qu’une onde électromagnétique ?

Une onde électromagnétique est une perturbation composée de deux champs oscillants : le champ électrique $E$ et le champ magnétique $B$. Ils sont perpendiculaires l’un à l’autre et à la direction de propagation.

![Champs électrique et magnétique d’une onde électromagnétique](https://images.openai.com/static-rsc-4/mCl8-JWzspfGcuCCs7AmlW0MJaLRO693n-zPnafd8rHRc7s23x28W831YQ2VPSOwr7qoCLTb2iZs_Rdl060KetWPka21FDB0PP962SGueM7QEG1y4sp-E4s5JEr-EzkklNNI1agA7HkDgLuw0hqFRpWX3v44Y5KDRR9va9zianM?purpose=inline)

Contrairement au son, une onde électromagnétique peut se propager dans le vide : la lumière du Soleil traverse l’espace jusqu’à la Terre.`,

    `# La fréquence $f$

La fréquence est le nombre d’oscillations effectuées en une seconde. Elle se mesure en hertz (Hz).

$$f=\\frac{N}{t}$$

$N$ est le nombre d’oscillations et $t$ la durée en secondes. Par exemple, 100 oscillations en 1 seconde correspondent à $f=100\\,\\text{Hz}$.

![Illustration de fréquence d’une onde](https://images.openai.com/static-rsc-4/0IoN2_K2l5WInl9FnurOUT1l6KCXPwzZN71CwVaoiLNxdWml5EFCemPz_l5ocBDVoaMBWdQ8gK-59-Hvr_rQRoK417ljr0pX6AEZlqu66rCFH_SCVsGgWZgRq_PE2GIMnhd2BgurvwlDWbIy5h0H9Zt8l0YgV8zuWXWBu0aPC4pvRMnO31UMjGVRBGOZPC4z?purpose=fullsize)`,

    `# La longueur d’onde $\\lambda$

La longueur d’onde est la distance entre deux points identiques consécutifs d’une onde, par exemple deux crêtes. Elle se mesure en mètres (m).

![Illustration de la longueur d’onde](https://images.openai.com/static-rsc-4/RgRHcs97_vCLDklEGSQB1OUSUkwsZIiCKZSneFd47xvfWweo0ScPKBkQSsc8RSNEhz0KYJO13acox8sTW8dexz0dLgooG8pNoRWUVDCudFYlwL-H2K5n0jBbFVTWX9wj2NoomxkOyqs2buhG2IR9jcWTKaQMmwufl2oe9S0Yt2umbSpKnzrM6h4gHHRn4aw5?purpose=fullsize)`,

    `# Relier fréquence et longueur d’onde

La relation fondamentale est :

$$c=\\lambda f$$

Dans le vide, la vitesse de propagation vaut $c=3\\times10^8\\,\\text{m/s}$. On peut donc calculer :

$$\\lambda=\\frac{c}{f}$$

Exemple : pour $f=100\\,\\text{MHz}=100\\times10^6\\,\\text{Hz}$, on obtient $\\lambda=\\frac{3\\times10^8}{100\\times10^6}=3\\,\\text{m}$.`,

    `# Une relation inverse

La fréquence et la longueur d’onde sont inversement proportionnelles :

$$f\\uparrow\\quad\\Rightarrow\\quad\\lambda\\downarrow$$

Plus la fréquence augmente, plus la longueur d’onde diminue. À l’inverse, une faible fréquence correspond à une grande longueur d’onde.`,

    `# À toi de calculer

Une onde se propage dans le vide avec une fréquence $f=6\\times10^7\\,\\text{Hz}$. Quelle est sa longueur d’onde ?

Utilise $\\lambda=\\frac{c}{f}$ avec $c=3\\times10^8\\,\\text{m/s}$.` ,

    `# Bilan et suite

- Une onde électromagnétique comporte des champs électrique et magnétique et peut voyager dans le vide.
- La fréquence $f$ se mesure en hertz ; la longueur d’onde $\\lambda$ se mesure en mètres.
- Dans le vide, $c=\\lambda f$ et $c=3\\times10^8\\,\\text{m/s}$.
- Quand $f$ augmente, $\\lambda$ diminue.

La prochaine leçon portera sur les basses fréquences : ondes radio, communications, bandes AM/FM et micro-ondes.`
  ],
  rounds: 10,
  exercises: [{
    type: 'Longueur d’onde',
    generate() {
      return {
        question: 'Une onde se propage dans le vide avec $f=6\\times10^7\\,\\text{Hz}$. Quelle est sa longueur d’onde ?',
        choices: ['5 m', '0,2 m', '2 m', '20 m'],
        correctIndex: 0,
        steps: [
          'On utilise $\\lambda=\\frac{c}{f}$ avec $c=3\\times10^8\\,\\text{m/s}$.' ,
          '$\\lambda=\\frac{3\\times10^8}{6\\times10^7}=0{,}5\\times10=5\\,\\text{m}$.' ,
          'La bonne réponse est **5 m**.'
        ]
      };
    }
  }, {
    type: 'Fréquence à partir des oscillations',
    generate() {
      const t = 2 + Math.floor(Math.random() * 5);
      const f = [20, 30, 40, 50][Math.floor(Math.random() * 4)];
      const N = f * t;
      const prompts = [
        `Une onde effectue ${N} oscillations en ${t} s. Quelle est sa fréquence ?`,
        `En ${t} secondes, un signal réalise ${N} oscillations. Calcule $f$.`,
        `On compte ${N} oscillations pendant ${t} s. Détermine la fréquence du signal.`
      ];
      return {
        question: prompts[Math.floor(Math.random() * prompts.length)],
        choices: [`${f} Hz`, `${f * 2} Hz`, `${N} Hz`, `${t} Hz`], correctIndex: 0,
        steps: [`On utilise $f=\\frac{N}{t}$.`, `$f=\\frac{${N}}{${t}}=${f}\\,\\text{Hz}$.`]
      };
    }
  }, {
    type: 'Calculer une fréquence à partir de la longueur d’onde',
    generate() {
      const data = [
        { lambda: 2, f: '1,5 × 10⁸' }, { lambda: 3, f: '1 × 10⁸' },
        { lambda: 5, f: '6 × 10⁷' }, { lambda: 10, f: '3 × 10⁷' }
      ][Math.floor(Math.random() * 4)];
      const prompts = [
        `Une onde a une longueur d’onde de ${data.lambda} m dans le vide. Quelle est sa fréquence ?`,
        `Calcule la fréquence d’une onde dont $\\lambda=${data.lambda}\\,\\text{m}$.`,
        `Dans le vide, $\\lambda=${data.lambda}\\,\\text{m}$. Détermine $f$.`
      ];
      const wrong = ['3 × 10⁸', '1,5 × 10⁸', '1 × 10⁸', '6 × 10⁷', '3 × 10⁷']
        .filter(x => x !== data.f).slice(0, 3).map(x => `${x} Hz`);
      return {
        question: prompts[Math.floor(Math.random() * prompts.length)],
        choices: [`${data.f} Hz`, ...wrong], correctIndex: 0,
        steps: ['On réorganise $c=\\lambda f$ : $f=\\frac{c}{\\lambda}$.',
          `$f=\\frac{3\\times10^8}{${data.lambda}}=${data.f}\\,\\text{Hz}$.`]
      };
    }
  }, {
    type: 'Relation entre fréquence et longueur d’onde',
    generate() {
      const hausse = Math.random() < 0.5;
      const answer = hausse ? 'Elle diminue' : 'Elle augmente';
      const prompts = hausse ? [
        'Si la fréquence d’une onde augmente, que devient sa longueur d’onde ?',
        'La fréquence est multipliée par 2. Comment varie la longueur d’onde ?',
        'Complète : quand $f$ augmente, $\\lambda$ …'
      ] : [
        'Si la fréquence d’une onde diminue, que devient sa longueur d’onde ?',
        'La fréquence est divisée par 2. Comment varie la longueur d’onde ?',
        'Complète : quand $f$ diminue, $\\lambda$ …'
      ];
      return {
        question: prompts[Math.floor(Math.random() * prompts.length)],
        choices: [answer, hausse ? 'Elle augmente' : 'Elle diminue', 'Elle reste identique', 'Elle disparaît'], correctIndex: 0,
        steps: ['Dans le vide, $c=\\lambda f$ est constante.',
          hausse ? 'La fréquence et la longueur d’onde varient en sens inverse : si $f$ augmente, $\\lambda$ diminue.' : 'Si $f$ diminue, $\\lambda$ augmente.']
      };
    }
  }, {
    type: 'Classer les ondes du spectre',
    generate() {
      const bandes = [
        { nom: 'ondes radio', zone: 'Basses fréquences' }, { nom: 'micro-ondes', zone: 'Basses fréquences' },
        { nom: 'lumière visible', zone: 'Lumière visible' }, { nom: 'ultraviolet', zone: 'Hautes fréquences' },
        { nom: 'rayons X', zone: 'Hautes fréquences' }, { nom: 'rayons gamma', zone: 'Hautes fréquences' }
      ];
      const b = bandes[Math.floor(Math.random() * bandes.length)];
      const zones = ['Basses fréquences', 'Lumière visible', 'Hautes fréquences'];
      const prompts = [`Dans quelle zone du spectre classe-t-on les ${b.nom} ?`,
        `Les ${b.nom} appartiennent à quelle grande région du spectre ?`,
        `Choisis la zone correspondant à : **${b.nom}**.`];
      return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: zones,
        correctIndex: zones.indexOf(b.zone), steps: [`Les ${b.nom} appartiennent à la zone **${b.zone}**.`] };
    }
  }, {
    type: 'Propagation des ondes électromagnétiques',
    generate() {
      const prompts = ['Une onde électromagnétique peut-elle se propager dans le vide ?',
        'La lumière du Soleil traverse l’espace. Quelle propriété cela illustre-t-il ?',
        'Quelle affirmation est vraie à propos de la propagation des ondes électromagnétiques ?'];
      return { question: prompts[Math.floor(Math.random() * prompts.length)],
        choices: ['Oui, elles peuvent se propager dans le vide', 'Non, elles ont toujours besoin d’air', 'Seule la lumière visible traverse le vide'],
        correctIndex: 0, steps: ['Une onde électromagnétique peut se propager dans le vide, contrairement au son qui nécessite un milieu matériel.'] };
    }
  }]
});
