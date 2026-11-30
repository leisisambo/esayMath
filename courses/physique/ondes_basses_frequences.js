/* Lecon EasyMath : ondes electromagnetiques de basses frequences. */
EM.lesson({
  slides: [
    `# Les ondes électromagnétiques de basses fréquences

Nous commençons par la partie gauche du spectre électromagnétique. Elle regroupe des ondes de fréquences relativement faibles et de longueurs d’onde relativement grandes : principalement les **ondes radio** et les **micro-ondes**.

![Les ondes radio et les micro-ondes dans le spectre électromagnétique](https://images.openai.com/static-rsc-4/4Xch2Mk9BQ-mtxd3DhSzCbRAsvmqluSrNATwNMtuEoab2udZRvhORf3IXmb9ct7CstV1XDZIyvN_aaPdxceQuiXlfrjBHVyQUH-gv3g5sL1fWFlOgadY0wq_JvqdtARmjHBzj15ZWTFvXrGWd6Mx-0-BnsbOeqYj-eCN9G4SKhRpW2fvBZQTOHAqtnscIb2R?purpose=fullsize)`,

    `# À quoi servent les ondes radio ?

Les ondes radio transmettent des informations à distance. Elles sont utilisées pour la radiodiffusion, les communications aéronautiques, les télécommunications, la navigation et certaines communications militaires.

Quand on écoute une station radio ou qu’on utilise un téléphone, des ondes électromagnétiques transportent des informations entre des appareils.

![Illustration des ondes radio](https://images.openai.com/static-rsc-4/Y6noHU9Xk8cNq12iH0nsouzTRsRMCZRTMg62krY1Mjg1HsCuArMa2KkhchYf5UMFj5vmBFtM_bLotMoCz91KC5qdB2ivsAGbJCJ_rT9eA9eJ2x0BwMDIjWLp4gIlsMz7jT-AZM2sjWDyXXtt6l3vlxDDP-1IIXNNzH6IRS4GbWqStENqioeHnvPPZXLVNOoC?purpose=fullsize)`,

    `# Les unités de fréquence

La fréquence s’exprime en hertz : $1\\,\\text{Hz}$ correspond à une oscillation par seconde.

| Unité | Symbole | Valeur |
| --- | --- | --- |
| kilohertz | kHz | $10^3\\,\\text{Hz}$ |
| mégahertz | MHz | $10^6\\,\\text{Hz}$ |
| gigahertz | GHz | $10^9\\,\\text{Hz}$ |
| térahertz | THz | $10^{12}\\,\\text{Hz}$ |

Ainsi, $100\\,\\text{MHz}=100\\,000\\,000\\,\\text{Hz}=10^8\\,\\text{Hz}$. La fréquence indique combien d’oscillations ont lieu chaque seconde.`,

    `# Les bandes radio

Les ondes radio sont réparties en bandes de fréquences. Chaque bande couvre approximativement un facteur 10.

| Bande | Fréquences |
| --- | --- |
| ELF | 3 à 30 Hz |
| VLF | 3 à 30 kHz |
| LF | 30 à 300 kHz |
| MF | 300 kHz à 3 MHz |
| HF | 3 à 30 MHz |
| VHF | 30 à 300 MHz |
| UHF | 300 MHz à 3 GHz |
| SHF | 3 à 30 GHz |
| EHF | 30 à 300 GHz |

Les préfixes k, M et G correspondent respectivement à $10^3$, $10^6$ et $10^9$.`,

    `# AM et FM : deux façons de moduler un signal

La modulation permet de transmettre une information, comme une voix ou une musique, grâce à une onde porteuse.

![Un poste radio AM/FM](https://images.openai.com/static-rsc-4/PNfZWOXijK1QxMnQO3kvpFSu1c8QGZBsX74UXXakZDM-bhg07zFg7LeXQ2xO5J5BmtbvEjBtWKKWDR3u2umSYDLl9D3tsvn-42f89neI5eIpcUkXK7gm7OQDOEiRUFNshucFZc4dxN3RUytPqGcz4J2JF2XSF7y50Wvncth4g309omvIxIl7-MtEsa8W7Mwx?purpose=inline)

- **AM** : l’amplitude de l’onde porteuse varie avec le signal ; sa fréquence porteuse reste approximativement constante.
- **FM** : la fréquence instantanée de l’onde porteuse varie avec le signal ; son amplitude reste approximativement constante.

![Installation de transmission radio FM](https://images.openai.com/static-rsc-4/LcB_lLELQz9hz7uTvVs7ZboHgek4BJXCD8ZK7G5GxaGRiVYsrhx3f4TbLpCWBBmsrtehmJny4ppPi4mmgmIyoVaFuJB5ojRzJpRlM9cmfYbj7zUbkNI99gtTSb5COikpQIdk7yoUkYEblAU8wn97d6ts94ubolsHnkqpVxgiNdg_DIea7duskfY9Jh9QGghW?purpose=fullsize)`,

    `# Comparer AM et FM

Dans les conditions habituelles de radiodiffusion, la FM résiste généralement mieux aux parasites que l’AM.

À retenir :

- AM signifie **modulation d’amplitude** : c’est principalement l’amplitude qui varie.
- FM signifie **modulation de fréquence** : c’est principalement la fréquence instantanée qui varie.

![Équipement de communication radio](https://images.openai.com/static-rsc-4/giLvI1AyaPMtM5RWgOjF43GHUKFBkDS62Za4UJ_LHBC69l-UERPIiKXfAntsrcMaVqIkJDbYGUT0eQ2g9WLTtLlFLcLvuxCPnUdjw3tjvNwJ_MW5S8M6_YkByTFjDBGXRu3zj1xOumUWmebHOd5VkuBG_90n0aFGC8l75wH3Ock?purpose=inline)`,

    `# Les micro-ondes

Les micro-ondes ont des fréquences plus élevées que celles de nombreuses bandes radio traditionnelles. Elles sont utilisées par le Wi-Fi, les communications satellitaires, les radars, les fours à micro-ondes et certains réseaux mobiles.

![Bandes de fréquences des micro-ondes](https://images.openai.com/static-rsc-4/v5KYSOap8DV2kfG--7p15ZbqNvQFfvfEl93DMqP0xXsLKhocbhiyPjOA8qzjRmFxTPfYDYIauqruPuhT-i107M6WqGwisvzgf3RWIr5pPYSZCRT9C8vSiJAq78VyT8G60V_s9MmTyN9-j3DK_qsbZTHHCqUR51hDHCDKhNtHh4wS0HZCg0MEqoaHikoGn10X?purpose=fullsize)

Exemples : Wi-Fi à 2,4 GHz, 5 GHz ou 6 GHz. Les bandes utilisées dépendent de la technologie et de la région.`,

    `# Pourquoi un four à micro-ondes chauffe-t-il ?

Dans un four, le champ électrique oscillant interagit avec des molécules polaires, notamment celles de l’eau. Cette interaction contribue au transfert d’énergie thermique vers l’aliment.

La fréquence couramment utilisée est environ $f=2{,}45\\,\\text{GHz}=2{,}45\\times10^9\\,\\text{Hz}$.

Dans le vide, sa longueur d’onde vaut :

$$\\lambda=\\frac{c}{f}=\\frac{3\\times10^8}{2{,}45\\times10^9}\\approx0{,}122\\,\\text{m}$$

Cela correspond à environ 12,2 cm.`,

    `# Comparer deux systèmes de communication

Considérons deux fréquences : $100\\,\\text{MHz}$ et $2{,}4\\,\\text{GHz}$.

- À $100\\,\\text{MHz}$, $\\lambda=\\frac{3\\times10^8}{100\\times10^6}=3\\,\\text{m}$.
- À $2{,}4\\,\\text{GHz}$, $\\lambda=\\frac{3\\times10^8}{2{,}4\\times10^9}=0{,}125\\,\\text{m}$.

La seconde fréquence est 24 fois plus élevée et sa longueur d’onde est 24 fois plus petite.

Une fréquence plus basse ne garantit pas à elle seule une meilleure portée : la puissance, les antennes, les obstacles et l’environnement comptent aussi.`,

    `# À retenir

- Les ondes radio et les micro-ondes transportent des informations à distance.
- $1\\,\\text{MHz}=10^6\\,\\text{Hz}$ et $1\\,\\text{GHz}=10^9\\,\\text{Hz}$.
- En AM, l’amplitude varie ; en FM, la fréquence instantanée varie.
- Les micro-ondes servent notamment au Wi-Fi, aux radars, aux satellites et aux fours.
- Dans le vide, $c=\\lambda f$ : une fréquence plus élevée correspond à une longueur d’onde plus petite.

La prochaine leçon abordera la lumière visible et les couleurs du rouge au violet.`
  ],
  rounds: 10,
  exercises: [
    {
      type: 'Longueur d’onde d’une onde radio',
      generate() {
        const values = [50, 75, 100, 150, 200, 300];
        const MHz = values[Math.floor(Math.random() * values.length)];
        const lambda = 300 / MHz;
        const answer = `${String(lambda).replace('.', ',')} m`;
        const prompts = [
          `Une station émet à ${MHz} MHz. Quelle est sa longueur d’onde dans le vide ?`,
          `Calcule $\\lambda$ pour une fréquence de ${MHz} MHz.`,
          `Un signal radio a une fréquence de ${MHz} MHz. Détermine sa longueur d’onde.`
        ];
        const wrong = [lambda * 2, lambda / 2, lambda + 1].map(x => `${String(x).replace('.', ',')} m`);
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [answer, ...wrong], correctIndex: 0,
          steps: ['On utilise $\\lambda=\\frac{c}{f}$ avec $c=3\\times10^8\\,\\text{m/s}$.',
            `$${MHz}\\,\\text{MHz}=${MHz}\\times10^6\\,\\text{Hz}$, donc $\\lambda=\\frac{3\\times10^8}{${MHz}\\times10^6}=${answer}$.`] };
      }
    },
    {
      type: 'Fréquence et unités',
      generate() {
        const data = [
          { value: 2.4, unit: 'GHz', answer: '2,4 × 10⁹ Hz' },
          { value: 5, unit: 'GHz', answer: '5 × 10⁹ Hz' },
          { value: 100, unit: 'MHz', answer: '1 × 10⁸ Hz' },
          { value: 30, unit: 'MHz', answer: '3 × 10⁷ Hz' },
          { value: 250, unit: 'kHz', answer: '2,5 × 10⁵ Hz' }
        ][Math.floor(Math.random() * 5)];
        const prompts = [`Convertis ${data.value} ${data.unit} en hertz.`,
          `Quelle fréquence en Hz correspond à ${data.value} ${data.unit} ?`,
          `Exprime ${data.value} ${data.unit} en notation scientifique, en hertz.`];
        const wrong = ['2,4 × 10⁹ Hz', '5 × 10⁹ Hz', '1 × 10⁸ Hz', '3 × 10⁷ Hz', '2,5 × 10⁵ Hz']
          .filter(x => x !== data.answer).slice(0, 3);
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [data.answer, ...wrong], correctIndex: 0,
          steps: [`${data.unit} vaut $10^${data.unit === 'GHz' ? '9' : data.unit === 'MHz' ? '6' : '3'}\\,\\text{Hz}$.`,
            `${data.value} ${data.unit} = **${data.answer}**.`] };
      }
    },
    {
      type: 'Modulation AM ou FM',
      generate() {
        const isFM = Math.random() < 0.5;
        const answer = isFM ? 'La fréquence instantanée' : 'L’amplitude';
        const prompts = isFM ? [
          'En modulation FM, quelle caractéristique de la porteuse varie avec le signal ?',
          'Dans l’expression « modulation de fréquence », quelle grandeur est modulée ?',
          'Une station utilise la FM. Quelle grandeur varie principalement ?'
        ] : [
          'En modulation AM, quelle caractéristique de la porteuse varie avec le signal ?',
          'Dans l’expression « modulation d’amplitude », quelle grandeur est modulée ?',
          'Une station utilise l’AM. Quelle grandeur varie principalement ?'
        ];
        return { question: prompts[Math.floor(Math.random() * prompts.length)],
          choices: [answer, isFM ? 'L’amplitude' : 'La fréquence instantanée', 'La vitesse de propagation', 'La charge électrique'], correctIndex: 0,
          steps: [isFM ? 'FM signifie modulation de fréquence : la fréquence instantanée varie avec le signal.' : 'AM signifie modulation d’amplitude : l’amplitude varie avec le signal.'] };
      }
    },
    {
      type: 'Longueur d’onde des micro-ondes',
      generate() {
        const data = [
          { f: '2,4', lambda: '0,125' }, { f: '5', lambda: '0,06' }, { f: '6', lambda: '0,05' }
        ][Math.floor(Math.random() * 3)];
        const prompts = [`Calcule la longueur d’onde dans le vide pour $f=${data.f}\\,\\text{GHz}$.`,
          `Un signal Wi-Fi a une fréquence de ${data.f} GHz. Quelle est sa longueur d’onde, environ ?`,
          `Quelle valeur obtient-on pour $\\lambda$ si $f=${data.f}\\,\\text{GHz}$ ?`];
        const wrong = ['0,0125 m', '0,05 m', '0,06 m', '0,125 m'].filter(x => x !== `${data.lambda} m`).slice(0, 3);
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [`${data.lambda} m`, ...wrong], correctIndex: 0,
          steps: ['$\\lambda=\\frac{c}{f}$ et $1\\,\\text{GHz}=10^9\\,\\text{Hz}$.',
            `$\\lambda=\\frac{3\\times10^8}{${data.f}\\times10^9}\\approx${data.lambda}\\,\\text{m}$.`] };
      }
    },
    {
      type: 'Portée et fréquence',
      generate() {
        const prompts = [
          'Une onde de fréquence plus basse a-t-elle toujours une meilleure portée ?',
          'Peut-on déduire la portée d’une communication à partir de la seule fréquence ?',
          'Quel énoncé décrit correctement la portée des ondes radio ?'
        ];
        return { question: prompts[Math.floor(Math.random() * prompts.length)],
          choices: ['Non : puissance, antennes, obstacles et environnement comptent aussi', 'Oui, la fréquence détermine seule la portée', 'Oui, une fréquence basse traverse toujours tous les obstacles'], correctIndex: 0,
          steps: ['La portée dépend de plusieurs facteurs : fréquence, puissance, antennes, obstacles et environnement. La fréquence seule ne suffit pas.'] };
      }
    }
  ]
});
