# FEP — Réfutation de la séparation au premier ordre supérieur

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR76–78. D : démonstration ; V : vérification finie ; C : question ouverte. Noyau normatif inchangé.

## 1. Statut de la conjecture de PR78 (D)

PR78 a montré que, pour p fixé, les signatures normalisées S_(r,χ)(p)=(id^r·μ)*χ évaluées à p, r≥1, reconstruisent les classes locales avec un nombre suffisant d'ordres compatibles. Le premier ordre supérieur compatible est r=1 pour les caractères pairs et r=2 pour les impairs. Le banc de PR78 ne présentait aucune collision locale à cet ordre pour les conducteurs 3..48 et p≤256.

La conjecture d'injectivité universelle à ce premier ordre est FAUSSE. Le contre-exemple suivant appartient à la classe primitive paire, avec p=30 et conducteur m=34081. Les théorèmes de reconstruction par Vandermonde, d'équivalence locale et d'ordre élevé de PR78 restent inchangés.

## 2. Construction explicite des deux caractères (D)

Les nombres 173 et 197 sont premiers ; 2 est générateur de leurs groupes d'unités (ordres respectifs 172 et 196). La vérification entière consiste à parcourir les puissances de 2 modulo chaque premier, qui donnent tous les résidus non nuls avant le retour à 1. Soit t_l(v) le logarithme discret de v modulo l en base 2.

Sur U_m, m=173·197=34081, définir

    χ_A(v)=exp(2πi[129 t_173(v)/172 +147 t_197(v)/196]),
    χ_B(v)=exp(2πi[129 t_173(v)/172 +49 t_197(v)/196]).

Les deux caractères sont prolongés par zéro hors des unités. Par le théorème chinois des restes, ils sont primitifs modulo m : chacune de leurs deux composantes sur un groupe d'unités premier est non principale. Les exposants locaux sont tous strictement compris entre zéro et l'ordre du groupe correspondant. Leur parité est paire, puisque χ_A(−1)=(-1)^(129+147)=1 et χ_B(−1)=(-1)^(129+49)=1.

Les logarithmes discrets utiles sont

| v | t_173(v) | t_197(v) |
|---:|---:|---:|
| 2 | 1 | 1 |
| 3 | 27 | 181 |
| 5 | 39 | 89 |

Les valeurs locales se calculent exactement en arithmétique modulaire, sur un dénominateur commun 8428=ppcm(172,196) :

| v | χ_A(v) | χ_B(v) |
|---:|---:|---:|
| 2 | −1 | +1 |
| 3 | +1 | −1 |
| 5 | +1 | −1 |

Les restrictions au sous-groupe engendré par 2,3,5 sont distinctes. Comme pgcd(30,m)=1, le registre n'est pas bloqué au sens de PR78.

## 3. Collision et séparation exacte (D)

Pour p=30=2·3·5, la formule multiplicative de PR77 donne

    S_(r,A)(30)=−(2^r+1)(3^r−1)(5^r−1),
    S_(r,B)(30)=−(2^r−1)(3^r+1)(5^r+1).

À r=1, les deux expressions valent −24. Les observables normalisées de premier ordre supérieur ne distinguent donc pas les classes locales.

La différence est exactement

    S_(r,A)(30)−S_(r,B)(30)=2(6^r+10^r−15^r−1).

Pour tout entier r≥2, (6/15)^r+(10/15)^r ≤ (2/5)^2+(2/3)^2 <1. La différence est strictement négative. En particulier, au premier ordre compatible suivant, r=3, les deux signatures valent respectivement −29016 et −24696, écart −4320. Dans cette famille à deux caractères, le premier ordre admissible séparateur est exactement r=3. Cela ne signifie pas que r=3 sépare toutes les autres classes du même conducteur.

La taille p=30 admet des profils attractifs, par exemple α=7/30. Les copies sous l'unité K=±30/(30N+7), N entier≥1, appartiennent bien au domaine étudié. La signature est toutefois construite par des comptages sur les profils de taille p, pas par l'observation d'un unique profil α=7/30.

## 4. Classification des collisions de restrictions réelles pour au plus trois premiers (D)

Fixer r≥1, p=gu non bloqué, g porté par les premiers du conducteur m, u premier à m, et deux caractères de même parité dont les valeurs sur les premiers de u appartiennent à {−1,+1}. Écrire u=∏ l_i^(e_i). Le module de la signature est

    |S_(r,χ)(p)| = g^r ∏ (l_i^r−χ(l_i)),

et son signe est

    μ(g)(−1)^ω(u) ∏ χ(l_i)^(e_i−1).

La signature est réelle et non nulle sur ce domaine. Poser ρ_r(l)=(l^r+1)/(l^r−1)>1. Pour des premiers distincts l, cette fonction est strictement décroissante. Le quotient des modules de deux signatures se réduit, après annulation des valeurs communes, à un produit de ρ_r(l) et de leurs inverses. Une collision de module exige donc une égalité de produits entre deux ensembles disjoints de premiers où les restrictions diffèrent.

Si u contient au plus deux premiers distincts, une telle égalité entre restrictions différentes est impossible : un produit non vide de facteurs >1 ne vaut pas 1, et deux facteurs ρ_r(l) distincts ne sont pas égaux. Un seul ordre r≥1 suffit alors pour distinguer toutes les restrictions locales réelles. Ceci ne couvre pas les restrictions complexes.

Si u contient exactement trois premiers a<b<c, la seule égalité non triviale possible est

    ρ_r(a)=ρ_r(b)ρ_r(c),

car seul le facteur le plus grand peut égaler un produit de deux facteurs >1. Les deux restrictions doivent être opposées sur les trois premiers, de type (−1,+1,+1) et (+1,−1,−1). Développer l'égalité donne la condition nécessaire et suffisante de collision de module :

    (b^r−a^r)(c^r−a^r)=a^(2r)−1.

La collision signée exige en plus e_a+e_b+e_c−3 pair, car le rapport des signes est (−1)^(e_a+e_b+e_c−3). Pour un u sans carré cette condition est automatique. Le facteur g^r et le signe μ(g) sont communs. Cette classification concerne des restrictions réalisables ; l'existence de signes abstraits ne garantit pas qu'ils s'étendent à deux caractères primitifs de même conducteur et de même parité.

À r=1 la condition devient

    (b−a)(c−a)=a²−1.

Pour a fixé, les candidats b,c s'obtiennent donc en énumérant les paires de diviseurs positifs distincts de a²−1, et en exigeant b,c premiers. Pour chaque triplet collisionnant à r=1, la collision de module disparaît à tout r>1 : la relation (ab)+(ac)=(bc)+1 et les inégalités 1<ab<ac<bc impliquent par stricte convexité de x↦x^r que (ab)^r+(ac)^r < (bc)^r+1. Une preuve directe consiste à écrire la différence des puissances sous forme d'intégrales de r x^(r−1) sur des intervalles de même longueur, le plus haut donnant une intégrale strictement supérieure.

Ainsi, dans la classe des restrictions réelles sur au plus trois premiers, deux ordres distincts r=1 et r=3 suffisent pour la parité paire ; le premier seul suffit si aucun triplet ne satisfait la condition ou si les signes se distinguent déjà. Pour la parité impaire, la conjecture de séparation à r=2 n'est pas résolue ici.

## 5. Contrôles exacts (V)

Le vérificateur indépendant parcourt les groupes d'unités de 173 et 197, vérifie la primalité, la primitivité des racines, la non-trivialité des composantes, la parité et les valeurs de χ sur les diviseurs de 30. Il confronte les sommes de diviseurs aux produits locaux : 62 identités pour r=1..31 et les deux caractères, ainsi que 31 différences exactes. Les résultats incluent la collision à r=1 et la séparation à tous les ordres testés r≥2 ; la preuve couvre tous les entiers r≥2.

Un banc complémentaire examine les 25 premiers ≤97 : 1500 configurations à deux premiers (ordres 1..5), 2300 triplets à l'ordre 1, 24400 évaluations de signes. Onze collisions abstraites de module sont détectées sur les triplets. Elles sont des candidats de restrictions réelles ; leur extension à des caractères primitifs pairs n'est pas affirmée. Le triplet (2,3,5) dispose du certificat complet ci-dessus. Il est minimal en produit parmi les supports à trois premiers, mais le conducteur 34081 n'est pas démontré minimal et aucun énoncé de minimalité globale sur les restrictions complexes n'est avancé.

Le premier essai indépendant a échoué à cause du pgcd signé pour l'entrée −1 ; la version finale utilise un pgcd non négatif et a réussi toutes les assertions. Les calculs sont réalisés en entiers exacts et BigInt. Ils vérifient les signatures normalisées, pas une simulation exhaustive de tous les états FEP.

![Collision et séparation](../figures/FEP_collision_premier_ordre.svg)

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_first_order_collision.js.

Sources internes : [PR77](https://github.com/Memorithm/FEP/pull/77), [PR78](https://github.com/Memorithm/FEP/pull/78). Les identités de multiplicativité et la notion de caractère primitif sont celles des notes précédentes ; la construction CRT est explicite. Antériorité bibliographique et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π demeurent inchangés.
