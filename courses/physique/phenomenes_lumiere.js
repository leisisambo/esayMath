/* Lecon EasyMath : reflexion, refraction, diffraction, interferences et polarisation. */
EM.lesson({
  slides: [
    `# Les phénomènes physiques de la lumière

Après avoir étudié le spectre, les fréquences, les longueurs d’onde et l’énergie des photons, observons comment la lumière se comporte quand elle rencontre une surface, traverse un milieu ou se superpose à une autre onde.

Nous allons découvrir cinq phénomènes : **réflexion, réfraction, diffraction, interférences et polarisation**.`,

    `# La réflexion

La réflexion se produit quand la lumière rencontre une surface et repart dans le milieu d’où elle venait. Le rayon qui arrive est le **rayon incident** ; celui qui repart est le **rayon réfléchi**.

La **normale** est la droite perpendiculaire à la surface au point d’incidence.

![Réflexion d’un rayon lumineux sur un miroir](https://images.openai.com/static-rsc-4/yHlUiGNRZj_RiCpIXkVEY9TICzQRERs69sF0mukz9PiO4dI5LnSjCX1bsmQ-LhuzO1AgyilVJjojCk_sk6H2fOv--U_ZVBSl9_32tgP-xc88xGBhORAvZssWq0Nh1do6-xRppi4gU94re6QJfDwKtG9mYmiS0UH0ZkqtFpwvIED_xdPHnAHCnq17F6oFr5qf?purpose=fullsize)`,

    `# La loi de la réflexion

La loi de la réflexion s’écrit :

$$i=r$$

Les angles d’incidence $i$ et de réflexion $r$ se mesurent **par rapport à la normale**, et non par rapport à la surface.

Exemple : si $i=30^\\circ$, alors $r=30^\\circ$.

![Rayons réfléchis par une surface lisse](https://images.openai.com/static-rsc-4/XLnWgwlucnu4rC_aXl70yu9bjqbjgZqlLJHe14HJroxDq_FKY6QPFo6IR9P8W3zXqauqGzOd7EMvKMBNQnQc3Hkpdbr0lIPVgc5yiNOwq9pUMk0Vv0r3vncmYX7lYn8nfztg9LTnGIWT6FC5hvG2O6ySVvLqkvqo4-SPfJZbWug?purpose=inline)

Une surface lisse produit principalement une réflexion **spéculaire**. Une surface rugueuse disperse la lumière réfléchie dans plusieurs directions : c’est la réflexion **diffuse**. C’est notamment ainsi que nous pouvons voir un mur.

![Réflexion diffuse sur une surface rugueuse](https://images.openai.com/static-rsc-4/Hd_A8KAPROa3Zg3_4qdpmDMpp97QEuv_NRtoFlxLwP8IULV546L_WanDAs8iAg5-wIo_uiwj-3x73gTAlGbha20DelHM_Yj3uYMZ2tAy5kcOorF9uZ2wj0-Ke67GCR7T3CyjfIG8itIVA5F67vdx8M8P50X5XXxxIW2D0Zts4fk?purpose=inline)`,

    `# La réfraction

La réfraction est le changement de direction de la lumière lorsqu’elle passe d’un milieu transparent à un autre où sa vitesse est différente. Une paille dans l’eau peut ainsi sembler « cassée » à la surface.

![Un rayon lumineux passe de l’air à l’eau](https://images.openai.com/static-rsc-4/sGERPT_4XjVR1gjuMRhKP3KFTGqNvQDI5jaMdgWQwGYlpt85GBHaCMSkAQ-cV_vnFziGALpXOqPTNinunkYJVJZInPeMtC-yqHKYK7eXJINHMFQxod4FEj6ZJGu3ha_hQkMjfCh7te9nIVZJlzL93RVj0aO2hM5Sadm5nD0Sscw?purpose=inline)

![Principe du trajet lumineux et du temps de parcours](https://images.openai.com/static-rsc-4/6_m4skYX50-ionJ2G5DfVGHnEBmORPIVfrxvQYmr37lHC_6bSQcrh7pzCIFJMBekin8qs1UUXJ4TowvuiZvqtQgKwqu8hJNZCJgcWBuX2WnbXpqkHeivBrDCbnL4jtjvpHs9LrY3BteYA3eJG8-HrE9kk_WUCRRwfjSjuF8fj7M?purpose=inline)`,

    `# Indice de réfraction et loi de Snell-Descartes

L’indice de réfraction d’un milieu est :

$$n=\\frac{c}{v}$$

$c$ est la vitesse de la lumière dans le vide et $v$ sa vitesse dans le milieu. Plus $n$ est grand, plus la vitesse dans le milieu est faible.

Pour un rayon passant du milieu 1 au milieu 2 :

$$n_1\\sin(i)=n_2\\sin(r)$$

Exemple : de l’air ($n_1\\approx1$) vers l’eau ($n_2=1{,}33$), avec $i=30^\\circ$ : $\\sin(r)=\\frac{1\\times\\sin(30^\\circ)}{1{,}33}\\approx0{,}376$, donc $r\\approx22{,}1^\\circ$.

En entrant dans un milieu d’indice plus élevé, le rayon se rapproche de la normale.`,

    `# La diffraction

La diffraction se produit lorsqu’une onde rencontre une ouverture ou un obstacle dont la taille est comparable à sa longueur d’onde. L’onde s’étale alors dans plusieurs directions.

![Diffraction d’une onde à travers une ouverture](https://images.openai.com/static-rsc-4/d4oA2gMbliTKAz7tVdrrJtMtcqzoGQ9lSFGcHnL9scsQItMd1b8QbAK-ubdJFMuEjzP_kOzjTqgAcrGpWXcJ3JI9KAH7QJ_EQAAVpu2Wuts8YniUma43BsanD_ayzBjBBC3roHfNw-pn5OAH3g5u5h8gypUQhQj8HUh2X4gUpIlGtpdSO7GVymmgQakxyOBz?purpose=inline)

La diffraction est particulièrement importante quand :

$$a\\approx\\lambda$$

$a$ représente la largeur de l’ouverture et $\\lambda$ la longueur d’onde. Une ouverture beaucoup plus large que $\\lambda$ produit généralement un étalement moins marqué.`,

    `# Les interférences

Les interférences apparaissent quand plusieurs ondes se superposent. Selon leur déphasage, elles se renforcent ou s’atténuent.

![Superposition d’ondes et interférences](https://images.openai.com/static-rsc-4/Y357GsUIXbUdmYd1rxBNrrByWy8gmgLX1pNkhaAmdZWdgI6tLTVi3M1CMP4fXLqZh2BlmOlv5S-Dwb_lrDqU9fogfrONMI9E65JwMxPHPAwsJ4CG4ihJRe3x-muOoyG1byoyDSz3JJk1q9GRXyZa9-lf3S7yLh7Zkg4MWifLa1I?purpose=inline)

- **Constructive** : les ondes arrivent en phase et se renforcent.
- **Destructive** : elles arrivent en opposition de phase et s’atténuent ; deux ondes de même amplitude peuvent s’annuler localement.`,

    `# L’expérience des fentes de Young

Une source éclaire deux fentes proches. Chaque fente produit une onde cohérente ; les ondes se superposent sur un écran et forment une alternance de franges lumineuses et sombres.

![Expérience d’interférence et de diffraction à deux fentes](https://images.openai.com/static-rsc-4/7YstfLyIpvc-lzi8iRWJFlyhX5XfAg7_n6w6goj9T6GbyB9hjDhcgzEhrimmxoYfVqBSWaBLkQdTcgW5tzld5zzC33mgH7YO0QzFaE8lpK3xvW0SLneU6-DyzHGFp2BiPXGy7yExuIt455V1U-moSRqW_NUl4DO3mj_yoPa_Yd4?purpose=inline)

Cette expérience met en évidence le comportement ondulatoire de la lumière.`,

    `# La polarisation

La polarisation concerne l’orientation des oscillations du champ électrique d’une onde lumineuse. La lumière naturelle est généralement non polarisée : ses directions d’oscillation sont variées.

Un filtre polarisant sélectionne une direction particulière d’oscillation.

![Fonctionnement d’un écran à cristaux liquides et de la polarisation](https://images.openai.com/static-rsc-4/mBdgVaB5uSjnv2bC2I0a_4lW1gjenB8xdozC8agCVCyVXPYXtEF1qvJFoSBqAbNsl7Lfb9UbUeL_mR6W5EhCPp5d9baOsvMeZVkIF0df5Yi4Ll6a6ViilCO-3UaF7ymW4R6WvWNK5VX-22wz_kws8QbgNA3HS6CsAa6r6H39M3o?purpose=inline)

![Lunettes polarisantes qui réduisent certains reflets](https://images.openai.com/static-rsc-4/fS1Bw9_v2rkNeKe0g6YI1rbkq6UVJUe0wihSSoUHb2pLx45l2NhejVGCXdX4fkmOsaEpN-kzCiTa6ZKYDmHs9E5oeM5WryQ-Nzo_tgyvk6u1-v1Dn4ZMLfFuJ2i6gFYyvvGnRPzH0pdEx8Ti5opfDHkqEiWC_wZrCEl8gD6BslFYy4dMVohX5EXGGu1wpQPf?purpose=fullsize)

Les lunettes polarisantes peuvent réduire certains reflets, par exemple sur l’eau ou la route.`,

    `# Bilan des phénomènes lumineux

| Phénomène | Description |
| --- | --- |
| Réflexion | La lumière repart après avoir rencontré une surface |
| Réfraction | Elle change de direction en passant dans un autre milieu |
| Diffraction | Elle s’étale après une ouverture ou autour d’un obstacle |
| Interférences | Plusieurs ondes se superposent et se renforcent ou s’atténuent |
| Polarisation | Le champ électrique est sélectionné selon une orientation |

Ces phénomènes montrent différentes façons dont la lumière interagit avec la matière et avec d’autres ondes.`
  ],
  rounds: 10,
  exercises: [
    {
      type: 'Loi de la réflexion',
      generate() {
        const i = [15, 25, 30, 40, 45, 60][Math.floor(Math.random() * 6)];
        const prompts = [`Un rayon arrive avec un angle d’incidence de ${i}°. Quel est l’angle réfléchi ?`,
          `Pour un angle d’incidence de ${i}°, détermine l’angle de réflexion.`,
          `Le rayon incident fait ${i}° avec la normale. Quel angle fait le rayon réfléchi avec elle ?`];
        const wrong = [90 - i, i + 15, i - 15, 90].filter(x => x > 0 && x !== i).slice(0, 3).map(x => `${x}°`);
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [`${i}°`, ...wrong], correctIndex: 0,
          steps: ['La loi de la réflexion est $i=r$. Les deux angles sont mesurés par rapport à la normale.', `Donc $r=${i}^\\circ$.`] };
      }
    },
    {
      type: 'Indice de réfraction',
      generate() {
        const data = [{ n: '1,5', v: '2 × 10⁸' }, { n: '2', v: '1,5 × 10⁸' }, { n: '1,25', v: '2,4 × 10⁸' }]
          [Math.floor(Math.random() * 3)];
        const prompts = [`La lumière se propage à ${data.v} m/s dans un milieu. Calcule son indice, avec $c=3\\times10^8\\,\\text{m/s}$.`,
          `Un milieu laisse passer la lumière à ${data.v} m/s. Quel est son indice de réfraction ?`,
          `Détermine $n$ si la vitesse dans le milieu est ${data.v} m/s.`];
        const wrong = ['1', '1,33', '1,5', '2,42', '0,75'].filter(x => x !== data.n).slice(0, 3);
        return { question: prompts[Math.floor(Math.random() * prompts.length)], choices: [data.n, ...wrong], correctIndex: 0,
          steps: ['On utilise $n=\\frac{c}{v}$.', `$n=\\frac{3\\times10^8}{${data.v}}\\approx${data.n}$.`] };
      }
    },
    {
      type: 'Réfraction et loi de Snell-Descartes',
      generate() {
        const item = [
          { n2: 1.5, i: 30, answer: 19.5 }, { n2: 1.33, i: 30, answer: 22.1 },
          { n2: 1.5, i: 45, answer: 28.1 }, { n2: 1.33, i: 45, answer: 32.1 }
        ][Math.floor(Math.random() * 4)];
        const r = Math.asin(Math.sin(item.i * Math.PI / 180) / item.n2) * 180 / Math.PI;
        const answer = `${r.toFixed(1).replace('.', ',')}°`;
        const prompts = [`Un rayon passe de l’air ($n_1=1$) vers un milieu d’indice ${String(item.n2).replace('.', ',')}, avec $i=${item.i}^\\circ$. Estime $r$.`,
          `Avec $n_1=1$, $n_2=${String(item.n2).replace('.', ',')}$ et $i=${item.i}^\\circ$, quel est l’angle réfracté ?`,
          `Applique Snell-Descartes pour un rayon incident à ${item.i}° qui entre dans un milieu d’indice ${String(item.n2).replace('.', ',')}.`];
        return { question: prompts[Math.floor(Math.random() * prompts.length)],
          choices: [answer, `${(r + 10).toFixed(1).replace('.', ',')}°`, `${(item.i + 10).toFixed(1).replace('.', ',')}°`, `${(r / 2).toFixed(1).replace('.', ',')}°`], correctIndex: 0,
          steps: ['$n_1\\sin(i)=n_2\\sin(r)$ donc $r=\\arcsin(\\frac{n_1\\sin(i)}{n_2})$.',
            `$r=\\arcsin(\\frac{\\sin(${item.i}^\\circ)}{${String(item.n2).replace('.', ',')}})\\approx${answer}$.`] };
      }
    },
    {
      type: 'Reconnaître un phénomène lumineux',
      generate() {
        const items = [
          { q: 'Quel phénomène fait repartir la lumière après sa rencontre avec un miroir ?', a: 'La réflexion', wrong: ['La réfraction', 'La diffraction', 'La polarisation'], why: 'La réflexion renvoie la lumière dans le milieu d’où elle venait.' },
          { q: 'Quel phénomène change la direction de la lumière lorsqu’elle passe de l’air à l’eau ?', a: 'La réfraction', wrong: ['La réflexion', 'Les interférences', 'La polarisation'], why: 'La réfraction est liée au changement de vitesse de propagation entre deux milieux.' },
          { q: 'Quel phénomène étale une onde après une petite ouverture ?', a: 'La diffraction', wrong: ['La réflexion', 'La réfraction', 'La polarisation'], why: 'La diffraction produit un étalement, particulièrement marqué quand l’ouverture est comparable à la longueur d’onde.' },
          { q: 'Quel phénomène produit des franges claires et sombres par superposition d’ondes ?', a: 'Les interférences', wrong: ['La réflexion', 'La réfraction', 'La dispersion'], why: 'Les interférences résultent de la superposition et du déphasage des ondes.' }
        ];
        const item = items[Math.floor(Math.random() * items.length)];
        const variants = [item.q, `Choisis le phénomène correspondant : ${item.q}`, `En optique, ${item.q}`];
        return { question: variants[Math.floor(Math.random() * variants.length)], choices: [item.a, ...item.wrong], correctIndex: 0, steps: [item.why] };
      }
    },
    {
      type: 'Diffraction, interférences et polarisation',
      generate() {
        const items = [
          { q: 'Quand la diffraction devient-elle particulièrement marquée ?', a: 'Quand la largeur de l’ouverture est comparable à la longueur d’onde', wrong: ['Quand l’ouverture est infiniment grande', 'Quand la lumière s’arrête', 'Seulement dans le vide'], why: 'La condition caractéristique est $a\\approx\\lambda$.' },
          { q: 'Que se passe-t-il lors d’interférences constructives ?', a: 'Les ondes en phase se renforcent', wrong: ['Les ondes disparaissent toujours', 'La lumière change de milieu', 'Le champ électrique est bloqué'], why: 'En phase, les amplitudes s’ajoutent : l’onde résultante est renforcée.' },
          { q: 'Que sélectionne un filtre polarisant ?', a: 'Une orientation du champ électrique', wrong: ['Une fréquence sonore', 'La vitesse de la lumière', 'La masse des photons'], why: 'Un filtre polarisant transmet certaines orientations d’oscillation du champ électrique.' }
        ];
        const item = items[Math.floor(Math.random() * items.length)];
        const variants = [item.q, `Quelle affirmation est correcte ? ${item.q}`, `Complète la notion : ${item.q}`];
        return { question: variants[Math.floor(Math.random() * variants.length)], choices: [item.a, ...item.wrong], correctIndex: 0, steps: [item.why] };
      }
    }
  ]
});
