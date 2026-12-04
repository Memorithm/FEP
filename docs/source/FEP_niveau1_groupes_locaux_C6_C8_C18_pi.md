# FEP — Groupes locaux C6, C8 et C18 à π ; chambres rationnelles de stabilité

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Extension expérimentale à pas unitaire, dans la continuité des PR90–92 ; noyau normatif inchangé.

## 1. Résultats exacts

Pour alpha=frac(1/|K|)=1/pi, considérer le registre minimal Z et T_b(x)=x+u(b-x), où u(d) vaut +1 pour 0<frac(d alpha)<1/2, -1 pour 1/2<frac(d alpha)<1, et 0 aux frontières. La liste de cibles de chaque mot, appliquée dans l'ordre de la liste, est donnée dans le vérificateur.

Trois mots W6, W8, W18 satisfont sur Z :

| Mot | Lettres | Identité globale | Cycles témoins |
|---|---:|---|---|
| W6 | 141 | W6^14=W6^8 | (-1834,-1837) ; (92,82,73) |
| W8 | 128 | W8^35=W8^27 | (26,48,61,45,39,23,17,14) |
| W18 | 142 | W18^54=W18^36 | (-15,-21) ; (-100,-78,-56,-65,-71,-87,-93,-109,-115) |

Lemme : si W^(t+p)=W^t sur tout le registre, et si le ppcm des périodes de cycles témoins est p, les p puissances W^E,...,W^(E+p-1), où E est un multiple de p supérieur ou égal à t, forment un groupe local C_p. L'identité des puissances implique la fermeture et les inverses, et les cycles distincts certifient l'ordre exact. Ici E=12,32,36 respectivement. Le neutre local W^E est distinct de l'identité globale puisque la première translation est non injective.

Le sous-groupe engendré par W18^38 dans le groupe de neutre W18^36 a ordre 9. On obtient donc C6,C8,C9,C18. Les périodes globales 6 et 18 ne supposent pas un cycle unique de longueur 6 ou 18 ; elles découlent des ppcm(2,3) et ppcm(2,9).

## 2. Certificat global et optimisation du rejeu

Après L lettres, x devient x+s avec |s|<=L. La décision suivante à cible b dépend de frac((b-s)alpha-frac(x alpha)). Ses frontières sont frac(j alpha+h/2), h=0,1. Pour L lettres, il suffit de j compris entre min(b)-L+1 et max(b)+L-1. Sur chaque cellule ouverte le déplacement cumulé est constant par induction ; seules les frontières h=0 appartiennent au registre minimal irrationnel.

On certifie 3183098861837906/10^16 < 1/pi < 3183098861837907/10^16 par la série alternée de Machin. L'ordre des frontières et leur quotient de réduction sont vérifiés aux deux extrémités, puis les déplacements sont évalués au représentant médian exact.

Optimisation : on calcule une fois la table de déplacement du mot W sur sa partition de longueur L=longueur(W), par évaluation directe des lettres. On évalue ensuite ses puissances par recherche dichotomique du déplacement à la phase courante frac(x alpha+s alpha). La partition de longueur (t+p)L fournit toutes les frontières nécessaires à l'identité globale. Ce calcul ne réduit jamais les indices entiers modulo un dénominateur rationnel. Les trois mots ont été découverts lors d'une recherche C++ pseudo-aléatoire (mt19937, graine 481223, grille 113/355), puis testés par un second programme C++ sur les cellules du registre irrationnel. Des candidats de périodes apparentes 12, 28, 66 et 20 sur la grille n'ont donné que 2, 2, 3 et 1 respectivement dans la certification irrationnelle ; ils ne sont pas retenus comme nouveaux ordres. Le vérificateur JS déposé ici utilise une autre implémentation du calcul des puissances et certifie indépendamment les trois témoins retenus.

## 3. Chambres de stabilité explicites

Inclure dans l'intervalle d'indices J tous les indices de frontières, 0 et les indices des cycles témoins. Soit H=max J-min J. Une collision de frontières ou une rencontre entre une phase témoin et une frontière exige (j-k)alpha congru à 0 ou 1/2 modulo 1, pour |j-k|<=H. Ainsi toutes les valeurs critiques possibles sont rationnelles de dénominateur réduit <=2H. Hors de ces valeurs, l'ordre circulaire des frontières et la position des phases témoins restent constants. Les identités et les cycles sont donc stables sur la chambre ouverte qui contient 1/pi. Le certificat détermine les deux fractions encadrantes en parcourant les dénominateurs 1..2H, avec comparaisons entières exactes.

| Ordre | Borne inférieure alpha | Borne supérieure alpha |
|---:|---|---|
| 6 | 113/355 | 2592/8143 |
| 8 | 113/355 | 5756/18083 |
| 18 | 113/355 | 9824/30863 |

Ces chambres sont suffisantes, pas nécessairement maximales pour les identités elles-mêmes. L'intersection contient 1/pi ; elle s'étend strictement au-delà de l'encadrement Machin de largeur 10^-16. Les résultats s'appliquent donc à tout paramètre irrationnel de cette intersection, et aux copies réciproques de pi sous l'unité. Par inversion, la chambre commune en module positif au voisinage de pi est (30863/9824,355/113). Rien n'est affirmé ici aux frontières rationnelles.

## 4. Qualification

Le vérificateur JavaScript BigInt a été exécuté : 57912 cellules ouvertes, 28956 frontières admissibles, 86868 comparaisons globales, cinq cycles témoins et trois chambres vérifiés, zéro assertion échouée. Les sorties exactes sont enregistrées dans results/real_phase_local_groups/pi_local_cyclic_six_eight_eighteen.json et la CI scientifique ci/fep-replays.json enregistre ce nouveau vérificateur dans une zone dédiée.

Rejeu : node verification/real_phase_local_groups/verify_pi_local_cyclic_six_eight_eighteen.js

Sources internes : PR90, PR91, PR92 ; méthode des partitions de phase et rigidité des modules réels. Aucun changement du référentiel normatif. Le rejeu distant et la relecture indépendante restent à confirmer. Les longueurs des mots ne sont pas revendiquées minimales ; l'existence de groupes d'ordre arbitraire, de groupes locaux non commutatifs et d'un neutre commun aux groupes construits reste ouverte. Aucune priorité bibliographique n'est revendiquée.
